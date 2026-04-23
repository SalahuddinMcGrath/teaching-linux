export interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'system';
  content: string;
  path?: string;
}

export type Distro = 'Arch' | 'Ubuntu' | 'Fedora' | 'Debian';

export function processCommand(cmd: string, distro: Distro): string {
  const c = cmd.trim();
  if (!c) return '';
  
  if (c === 'clear') return 'CLEAR'; // special signal
  
  const args = c.split(' ').filter(Boolean);
  const command = args[0];

  switch (command) {
    case 'pwd':
      return '/home/maccraith';
    case 'ls':
      return 'welcome.txt';
    case 'cd':
      return '';
    case 'whoami':
      return 'maccraith';
    case 'echo':
      return args.slice(1).join(' ');
    case 'cat':
      if (args[1] === 'welcome.txt') return 'Welcome to ArchLab!';
      return `cat: ${args[1] || ''}: No such file or directory`;
    case 'sudo':
      if (args[1] === 'rm' && args.includes('-rf') && args.includes('/')) {
        return 'MELTDOWN'; // special signal
      }
      return '[sudo] password for maccraith: \nSorry, try again.';
    case 'pacman':
      if (distro !== 'Arch') return `bash: pacman: command not found`;
      if (args[1] === '-S') return `resolving dependencies...\nlooking for conflicting packages...\nPackages (1) ${args[2]}\nTotal Installed Size: 1.20 MiB\n:: Proceed with installation? [Y/n] y\n(1/1) installing ${args[2]}...`;
      return 'error: no operation specified (use -h for help)';
    case 'apt':
    case 'apt-get':
      if (distro !== 'Ubuntu' && distro !== 'Debian') return `bash: ${command}: command not found`;
      if (args[1] === 'install') return `Reading package lists... Done\nBuilding dependency tree... Done\nThe following NEW packages will be installed:\n  ${args[2]}\n0 upgraded, 1 newly installed, 0 to remove.\nInstalling ${args[2]}...`;
      return 'apt: Missing operation';
    case 'dnf':
      if (distro !== 'Fedora') return `bash: dnf: command not found`;
      if (args[1] === 'install') return `Last metadata expiration check: 0:01:23 ago.\nDependencies resolved.\nInstalling:\n ${args[2]}\n\nComplete!`;
      return 'dnf: Missing command';
    case 'neofetch':
      return `OS: ${distro} Linux x86_64\nHost: ArchLab Simulator\nKernel: 6.8.0-arch-1\nUptime: 42 mins\nPackages: 1337\nShell: bash 5.1.16`;
    case 'help':
      return `ArchLab Simulator supported commands:\npwd, ls, cd, whoami, echo, cat, sudo, neofetch, clear, help\nPackage managers: pacman, apt, dnf`;
    default:
      return `bash: ${command}: command not found`;
  }
}
