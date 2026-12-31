
export const SYMPTOMS = [
    {
        id: 'no-internet',
        title: 'No internet at all',
        ar: 'مفيش نت خالص على الجهاز.',
        steps: [
            {
                title: 'Check whether the device has an IP address',
                detail: 'An address starting with 169.254 (APIPA) means DHCP never answered, so the problem is the cable, the Wi-Fi link or the DHCP server, not the internet.',
                ar: 'لو العنوان بيبدأ بـ 169.254 يبقى الجهاز ما خدش IP من DHCP، فالعيب في الكابل أو الواي فاي أو سيرفر DHCP.',
                commands: [
                    { os: 'Windows', text: 'ipconfig /all' },
                    { os: 'Linux', text: 'ip a' },
                ],
            },
            {
                title: 'Ping the default gateway',
                detail: 'Read the Default Gateway from the output above and ping that address. No reply means the problem is between the PC and the router.',
                ar: 'خد Default Gateway من المخرجات واعمل ping عليه. لو مش بيرد، العيب بين الجهاز والراوتر.',
                commands: [
                    { os: 'Windows', text: 'ping 192.168.1.1' },
                    { os: 'Linux', text: 'ping -c 4 192.168.1.1' },
                ],
            },
            {
                title: 'Ping a public IP address',
                detail: 'If 8.8.8.8 replies, routing works and the problem is name resolution only. If it fails, the path or the ISP is down.',
                ar: 'لو 8.8.8.8 رد يبقى المسار شغال والعيب في تحويل الأسماء بس. لو فشل، العيب في المسار أو المزود.',
                commands: [
                    { os: 'Windows', text: 'ping 8.8.8.8' },
                    { os: 'Linux', text: 'ping -c 4 8.8.8.8' },
                ],
            },
            {
                title: 'Ping a domain name',
                detail: 'Names fail while IPs work means DNS. Use the DNS symptom in the list above.',
                ar: 'الأسماء بتفشل و IP شغال معناها DNS. خد خيار DNS من القائمة.',
                commands: [
                    { os: 'Windows', text: 'ping google.com' },
                    { os: 'Linux', text: 'ping -c 4 google.com' },
                ],
            },
            {
                title: 'Find where the path breaks',
                detail: 'Latency or timeouts starting at the first hop past the router point at the ISP, not at the PC.',
                ar: 'لو التأخير بدأ من أول راوتر بعد جهازك، العيب عند المزود مش عندك.',
                commands: [
                    { os: 'Windows', text: 'tracert 8.8.8.8' },
                    { os: 'Linux', text: 'traceroute 8.8.8.8' },
                ],
            },
            {
                title: 'Test a second device on the same network',
                detail: 'Another device online means the fault is on this PC (NIC, IP settings, proxy). Everything offline means the router or the ISP.',
                ar: 'جهاز تاني شغال معناها العيب في الجهاز ده. كله واقع معناها الراوتر أو المزود.',
            },
        ],
    },
    {
        id: 'server',
        title: 'Cannot reach a server',
        ar: 'السيرفر أو الخدمة مش بتفتح من جهازي.',
        steps: [
            {
                title: 'Ping the server by IP address',
                detail: 'No reply means the server is down, a firewall is dropping ICMP, or the route is broken. A reply to ping is not proof the service works.',
                ar: 'لو مش بيرد يا إما السيرفر واقع يا إما فايروول أو مسار مقطوع. والرد على ping مش دليل إن الخدمة شغالة.',
                commands: [
                    { os: 'Windows', text: 'ping 10.0.0.20' },
                    { os: 'Linux', text: 'ping -c 4 10.0.0.20' },
                ],
            },
            {
                title: 'Ping the server by name',
                detail: 'If the name does not resolve, this is a DNS problem. If it resolves to a different IP than expected, check which DNS server answered.',
                ar: 'لو الاسم مش بيتحل فالمشكلة DNS. لو رجع IP غير المتوقع، شوف أنهي DNS رد.',
                commands: [
                    { os: 'Windows', text: 'ping fileserver.company.local' },
                    { os: 'Linux', text: 'ping -c 4 fileserver.company.local' },
                ],
            },
            {
                title: 'Ask DNS directly',
                detail: 'This shows the address the DNS server really returns, without the PC cache in the way.',
                ar: 'كده تشوف العنوان اللي DNS بيرجعه فعلًا من غير كاش الجهاز.',
                commands: [
                    { os: 'Windows', text: 'nslookup fileserver.company.local' },
                    { os: 'Linux', text: 'dig fileserver.company.local' },
                ],
            },
            {
                title: 'Test the service port',
                detail: '443 for HTTPS, 3389 for RDP, 445 for file shares, 25 for SMTP. A closed port with a live ping points at the service or a firewall rule.',
                ar: '443 للموقع، 3389 للـRDP، 445 للمشاركة. بورت مقفول مع ping شغال معناها الخدمة أو فايروول.',
                commands: [
                    { os: 'Windows', text: 'Test-NetConnection fileserver.company.local -Port 443' },
                    { os: 'Linux', text: 'nc -vz fileserver.company.local 443' },
                ],
            },
            {
                title: 'Confirm the network and VPN',
                detail: 'An internal server needs the office network or the VPN. Then check the local firewall is not blocking the client.',
                ar: 'السيرفر الداخلي محتاج شبكة الشركة أو VPN، وبعدها شوف فايروول الجهاز.',
            },
            {
                title: 'Trace the route to the server',
                detail: 'The hop where replies stop is where the path breaks.',
                ar: 'hop اللي الردود بتقف عنده هو مكان القطع.',
                commands: [
                    { os: 'Windows', text: 'tracert 10.0.0.20' },
                    { os: 'Linux', text: 'traceroute 10.0.0.20' },
                ],
            },
        ],
    },
    {
        id: 'dns',
        title: 'DNS is not resolving',
        ar: 'الأسماء مش بتتحول لعناوين، زي google.com.',
        steps: [
            {
                title: 'Prove the connection itself works',
                detail: 'A reply from 8.8.8.8 means the network is fine and only name resolution is broken.',
                ar: 'رد من 8.8.8.8 معناها الشبكة سليمة والعيب في تحويل الأسماء بس.',
                commands: [
                    { os: 'Windows', text: 'ping 8.8.8.8' },
                    { os: 'Linux', text: 'ping -c 4 8.8.8.8' },
                ],
            },
            {
                title: 'Ask the configured DNS server',
                detail: 'This is the server the PC actually uses, from its adapter settings.',
                ar: 'ده السيرفر اللي الجهاز بيستخدمه فعلًا من إعدادات الكارت.',
                commands: [
                    { os: 'Windows', text: 'nslookup google.com' },
                    { os: 'Linux', text: 'dig google.com' },
                ],
            },
            {
                title: 'Ask a public DNS server instead',
                detail: 'If 8.8.8.8 answers and your own DNS server does not, the DNS server is the fault.',
                ar: 'لو 8.8.8.8 رد و DNS بتاعك لأ، يبقى سيرفر DNS هو العيب.',
                commands: [
                    { os: 'Windows', text: 'nslookup google.com 8.8.8.8' },
                    { os: 'Linux', text: 'dig @8.8.8.8 google.com' },
                ],
            },
            {
                title: 'Read the DNS settings',
                detail: 'A wrong or unreachable DNS server here explains every name failure.',
                ar: 'سيرفر DNS غلط أو مش متاح هنا بيفسر فشل كل الأسماء.',
                commands: [
                    { os: 'Windows', text: 'ipconfig /all' },
                    { os: 'Linux', text: 'resolvectl status' },
                ],
            },
            {
                title: 'Clear the DNS cache',
                detail: 'An old or poisoned entry survives a fix until the cache is cleared.',
                ar: 'سجل قديم أو غلط بيفضل شغال لحد ما تمسح الكاش.',
                commands: [
                    { os: 'Windows', text: 'ipconfig /flushdns' },
                    { os: 'Linux', text: 'sudo resolvectl flush-caches' },
                ],
            },
            {
                title: 'Test with a different DNS server',
                detail: 'Set 1.1.1.1 or 8.8.8.8 on the adapter. If names resolve, put the correct server back and fix that server.',
                ar: 'حط 1.1.1.1 أو 8.8.8.8 مؤقتًا. لو اشتغل، رجّع سيرفرك وصححه.',
            },
            {
                title: 'For an internal name, check the VPN',
                detail: 'Company names only resolve on the company DNS, so you need the office network or the VPN.',
                ar: 'أسماء الشركة بتتحل من DNS الشركة بس، فمحتاج الشبكة أو VPN.',
                commands: [{ os: 'Windows', text: 'ipconfig /registerdns' }],
            },
        ],
    },
    {
        id: 'slow',
        title: 'The connection is slow',
        ar: 'النت شغال بس بطيء.',
        steps: [
            {
                title: 'Measure latency and packet loss',
                detail: 'Loss above 1 percent, or a ping that jumps around, points at Wi-Fi or the line rather than the server.',
                ar: 'loss أكتر من 1% أو ping متقلب معناها مشكلة واي فاي أو خط.',
                commands: [
                    { os: 'Windows', text: 'ping -n 20 8.8.8.8' },
                    { os: 'Linux', text: 'ping -c 20 8.8.8.8' },
                ],
            },
            {
                title: 'See what is using the bandwidth',
                detail: 'Sort by network in Task Manager on Windows, or use top on Linux. Updates and backups are the usual cause.',
                ar: 'رتّب حسب الشبكة في Task Manager، والتحديثات و backup هما السبب الأشهر.',
                commands: [
                    { os: 'Windows', text: 'netstat -ano | findstr ESTABLISHED' },
                    { os: 'Linux', text: 'ss -tunap' },
                ],
            },
            {
                title: 'Try a cable or another network',
                detail: 'A crowded channel or a weak signal slows everything. A cable removes the doubt.',
                ar: 'قناة مزدحمة أو إشارة ضعيفة بتبطّأ كل حاجة، والكابل بيقطع الشك.',
            },
            {
                title: 'See where the delay starts',
                detail: 'Delay that grows at one hop is that network, not your PC.',
                ar: 'لو التأخير بيزيد من hop معين، المشكلة في الشبكة دي مش في جهازك.',
                commands: [
                    { os: 'Windows', text: 'tracert 8.8.8.8' },
                    { os: 'Linux', text: 'mtr -rw 8.8.8.8' },
                ],
            },
            {
                title: 'Check for a proxy, VPN or a router limit',
                detail: 'A proxy or VPN in the path caps speed. Turn it off and test again, then check the router for a per-device limit.',
                ar: 'بروكسي أو VPN شغال بيقلل السرعة. قفله وجرّب، وشوف الراوتر فيه limit على جهازك.',
            },
            {
                title: 'Compare with another device',
                detail: 'Slow everywhere means the line or the router. Slow on one device only means the device.',
                ar: 'بطيء على الكل معناها الخط أو الراوتر، وبطيء على جهازك بس معناها الجهاز.',
            },
        ],
    },
    {
        id: 'wifi',
        title: 'Wi-Fi keeps dropping',
        ar: 'الواي فاي بيقطع كل شوية.',
        steps: [
            {
                title: 'Watch the drop while it happens',
                detail: 'Run a continuous ping. A few lost replies at the moment of the drop prove the wireless link is the fault, not the server.',
                ar: 'سيب ping شغال وقت القطعة. لو الردود ضاعت في نفس اللحظة يبقى العيب في الواي فاي مش في السيرفر.',
                commands: [
                    { os: 'Windows', text: 'ping -t 8.8.8.8' },
                    { os: 'Linux', text: 'ping 8.8.8.8' },
                ],
            },
            {
                title: 'Read the Wi-Fi adapter state',
                detail: 'Signal strength, channel and the current rate are in this output. Below about 50 percent signal, drops are expected.',
                ar: 'شوف قوة الإشارة والقناة والسرعة. إشارة أقل من 50% معناها القطع طبيعي.',
                commands: [
                    { os: 'Windows', text: 'netsh wlan show interfaces' },
                    { os: 'Linux', text: 'iw dev wlan0 link' },
                ],
            },
            {
                title: 'Compare another device on the same Wi-Fi',
                detail: 'Only this device dropping points at the adapter or its driver. Everything dropping points at the access point.',
                ar: 'جهازك بس بيقطع يبقى الكارت أو التعريف، وكل الأجهزة بتقطع يبقى الأكسس بوينت.',
            },
            {
                title: 'Renew the DHCP lease',
                detail: 'An expired or conflicting lease looks exactly like a drop every few minutes.',
                ar: 'lease منتهي أو متعارض بيبان كأنه قطع كل كام دقيقة. جدّد العنوان.',
                commands: [
                    { os: 'Windows', text: 'ipconfig /release && ipconfig /renew' },
                    { os: 'Linux', text: 'sudo dhclient -r && sudo dhclient' },
                ],
            },
            {
                title: 'Turn off adapter power saving',
                detail: 'Windows and Linux both switch the card down to save power, and that shows up as a drop when the machine is idle.',
                ar: 'توفير الطاقة بيطفي الكارت وقت السكون، وده بيبان كقطع لما تسيب الجهاز.',
                commands: [
                    { os: 'Windows', text: 'powercfg /query SCHEME_CURRENT SUB_NIC' },
                    { os: 'Linux', text: 'iwconfig wlan0 power off' },
                ],
            },
            {
                title: 'Check the driver and the Wi-Fi report',
                detail: 'The Windows report writes an HTML file listing every disconnect with its reason code.',
                ar: 'تقرير ويندوز بيكتب كل قطعة وسببها، وفي لينكس شوف لوج NetworkManager.',
                commands: [
                    { os: 'Windows', text: 'netsh wlan show wlanreport' },
                    { os: 'Linux', text: 'journalctl -u NetworkManager -n 50' },
                ],
            },
            {
                title: 'If it drops when you move around, it is roaming',
                detail: 'Two access points with the same SSID and a weak handover drop the link. Check the AP channel plan and the roaming threshold.',
                ar: 'لو القطع بيحصل وأنت بتتحرك، المشكلة في التنقل بين الأكسس بوينت مش في جهازك.',
            },
        ],
    },
];


export const PORTS = [
    { port: 20, proto: 'TCP', service: 'FTP data', use: 'Carries the files themselves in an FTP transfer.', ar: 'نقل بيانات FTP', keys: 'ftp data file transfer' },
    { port: 21, proto: 'TCP', service: 'FTP control', use: 'Login and commands for FTP.', ar: 'تحكم FTP: الدخول والأوامر', keys: 'ftp control' },
    { port: 22, proto: 'TCP', service: 'SSH', use: 'Encrypted remote login and file copy.', ar: 'دخول آمن عن بعد', keys: 'ssh secure shell remote' },
    { port: 23, proto: 'TCP', service: 'Telnet', use: 'Remote login in clear text, avoid it today.', ar: 'دخول عن بعد بدون تشفير', keys: 'telnet' },
    { port: 25, proto: 'TCP', service: 'SMTP', use: 'Mail server to mail server delivery.', ar: 'إرسال بريد بين السيرفرات', keys: 'smtp mail' },
    { port: 53, proto: 'TCP/UDP', service: 'DNS', use: 'Turns names into IP addresses.', ar: 'تحويل الأسماء لعناوين', keys: 'dns domain name' },
    { port: 67, proto: 'UDP', service: 'DHCP server', use: 'Hands out IP addresses to the network.', ar: 'توزيع عناوين IP', keys: 'dhcp server' },
    { port: 68, proto: 'UDP', service: 'DHCP client', use: 'The PC side that receives the address.', ar: 'استقبال العنوان من السيرفر', keys: 'dhcp client' },
    { port: 69, proto: 'UDP', service: 'TFTP', use: 'Simple file copy, used for router firmware and configs.', ar: 'نقل ملفات بسيط للفيرموير', keys: 'tftp' },
    { port: 80, proto: 'TCP', service: 'HTTP', use: 'Web pages without encryption.', ar: 'مواقع بدون تشفير', keys: 'http web' },
    { port: 88, proto: 'TCP/UDP', service: 'Kerberos', use: 'Domain logon tickets in Active Directory.', ar: 'مصادقة الدومين', keys: 'kerberos ad authentication' },
    { port: 110, proto: 'TCP', service: 'POP3', use: 'Downloads mail to one device.', ar: 'تنزيل البريد', keys: 'pop3 mail' },
    { port: 123, proto: 'UDP', service: 'NTP', use: 'Keeps clocks in sync.', ar: 'ضبط الوقت', keys: 'ntp time' },
    { port: 135, proto: 'TCP', service: 'MS RPC', use: 'Windows remote service calls.', ar: 'خدمات ويندوز عن بعد', keys: 'rpc windows' },
    { port: 137, proto: 'UDP', service: 'NetBIOS name', use: 'Old Windows name resolution.', ar: 'أسماء أجهزة ويندوز القديمة', keys: 'netbios name' },
    { port: 139, proto: 'TCP', service: 'NetBIOS session', use: 'Old Windows file sharing.', ar: 'مشاركة ملفات قديمة', keys: 'netbios session' },
    { port: 143, proto: 'TCP', service: 'IMAP', use: 'Reads mail while it stays on the server.', ar: 'قراءة البريد من السيرفر', keys: 'imap mail' },
    { port: 161, proto: 'UDP', service: 'SNMP', use: 'Monitoring of routers and switches.', ar: 'مراقبة الراوترات والسويتشات', keys: 'snmp monitoring' },
    { port: 179, proto: 'TCP', service: 'BGP', use: 'Exchanges routes between routers.', ar: 'تبادل المسارات بين الراوترات', keys: 'bgp routing' },
    { port: 389, proto: 'TCP/UDP', service: 'LDAP', use: 'Queries the directory, including Active Directory.', ar: 'استعلام Active Directory', keys: 'ldap directory ad' },
    { port: 443, proto: 'TCP', service: 'HTTPS', use: 'Web pages with TLS encryption.', ar: 'مواقع مشفرة', keys: 'https tls web' },
    { port: 445, proto: 'TCP', service: 'SMB', use: 'Windows file and printer sharing.', ar: 'مشاركة ملفات وطابعات ويندوز', keys: 'smb file share windows' },
    { port: 465, proto: 'TCP', service: 'SMTPS', use: 'SMTP wrapped in TLS.', ar: 'SMTP مشفر', keys: 'smtps mail' },
    { port: 500, proto: 'UDP', service: 'ISAKMP', use: 'Builds the IPsec VPN tunnel.', ar: 'بناء VPN', keys: 'ipsec ike vpn' },
    { port: 514, proto: 'UDP', service: 'Syslog', use: 'Devices send their logs here.', ar: 'استقبال اللوجات', keys: 'syslog logging' },
    { port: 587, proto: 'TCP', service: 'SMTP submission', use: 'A mail client sending mail out.', ar: 'إرسال بريد من العميل', keys: 'smtp submission mail client' },
    { port: 636, proto: 'TCP', service: 'LDAPS', use: 'LDAP over TLS.', ar: 'LDAP مشفر', keys: 'ldaps directory' },
    { port: 993, proto: 'TCP', service: 'IMAPS', use: 'IMAP over TLS.', ar: 'IMAP مشفر', keys: 'imaps mail' },
    { port: 995, proto: 'TCP', service: 'POP3S', use: 'POP3 over TLS.', ar: 'POP3 مشفر', keys: 'pop3s mail' },
    { port: 1194, proto: 'UDP', service: 'OpenVPN', use: 'OpenVPN tunnels.', ar: 'VPN مفتوح المصدر', keys: 'openvpn vpn' },
    { port: 1433, proto: 'TCP', service: 'SQL Server', use: 'Microsoft SQL Server database.', ar: 'قاعدة بيانات مايكروسوفت', keys: 'mssql sql server database' },
    { port: 1521, proto: 'TCP', service: 'Oracle DB', use: 'Oracle database listener.', ar: 'قاعدة بيانات أوراكل', keys: 'oracle database' },
    { port: 1723, proto: 'TCP', service: 'PPTP', use: 'Old VPN protocol, mostly replaced.', ar: 'VPN قديم', keys: 'pptp vpn' },
    { port: 1812, proto: 'UDP', service: 'RADIUS', use: 'Authenticates users joining the network.', ar: 'مصادقة الدخول للشبكة', keys: 'radius aaa authentication' },
    { port: 3128, proto: 'TCP', service: 'Squid proxy', use: 'Common HTTP proxy port.', ar: 'سيرفر بروكسي', keys: 'squid proxy' },
    { port: 3306, proto: 'TCP', service: 'MySQL', use: 'MySQL and MariaDB databases.', ar: 'قاعدة بيانات MySQL', keys: 'mysql mariadb database' },
    { port: 3389, proto: 'TCP/UDP', service: 'RDP', use: 'Windows Remote Desktop.', ar: 'ريموت ديسكتوب', keys: 'rdp remote desktop windows' },
    { port: 5060, proto: 'TCP/UDP', service: 'SIP', use: 'Sets up VoIP calls.', ar: 'بدء مكالمات VoIP', keys: 'sip voip' },
    { port: 5432, proto: 'TCP', service: 'PostgreSQL', use: 'PostgreSQL database.', ar: 'قاعدة بيانات PostgreSQL', keys: 'postgres database' },
    { port: 5900, proto: 'TCP', service: 'VNC', use: 'Remote screen sharing.', ar: 'تحكم في الشاشة عن بعد', keys: 'vnc remote screen' },
    { port: 6379, proto: 'TCP', service: 'Redis', use: 'In-memory cache.', ar: 'كاش', keys: 'redis cache' },
    { port: 8080, proto: 'TCP', service: 'HTTP proxy', use: 'Alternative HTTP port, often a proxy.', ar: 'بورت بديل للمواقع', keys: 'http proxy alt' },
    { port: 8443, proto: 'TCP', service: 'HTTPS alt', use: 'Alternative HTTPS port on appliances.', ar: 'بورت بديل مشفر', keys: 'https alt' },
    { port: 9100, proto: 'TCP', service: 'RAW printing', use: 'Sends a print job straight to a printer.', ar: 'طباعة مباشرة للطابعة', keys: 'printer raw jetdirect' },
    { port: 27017, proto: 'TCP', service: 'MongoDB', use: 'MongoDB database.', ar: 'قاعدة بيانات MongoDB', keys: 'mongodb database' },
];

export const TOP20 = [20, 21, 22, 23, 25, 53, 67, 68, 80, 110, 123, 143, 161, 179, 389, 443, 445, 3389, 8080, 3306];
