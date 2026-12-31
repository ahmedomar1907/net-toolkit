// Quiz content. Add a quiz here and the section picks it up with no code change:
// { id, ar, en, questions: [{ q, options: [four strings], answer: 1-4, en, ar }] }

export const QUIZZES = [
    {
        "id": "basics",
        "ar": "أساسيات الشبكات",
        "en": "Networking basics",
        "questions": [
            {
                "q": "What does DHCP do?",
                "options": [
                    "Assigns IP addresses automatically",
                    "Translates domain names",
                    "Encrypts traffic",
                    "Routes packets"
                ],
                "answer": 1,
                "en": "DHCP automatically gives devices IP settings.",
                "ar": "DHCP بيوزع إعدادات IP تلقائيًا."
            },
            {
                "q": "Which device connects different networks?",
                "options": [
                    "Switch",
                    "Router",
                    "Hub",
                    "Access point"
                ],
                "answer": 2,
                "en": "Routers forward traffic between networks.",
                "ar": "الراوتر بيربط الشبكات ببعض."
            },
            {
                "q": "DNS translates what?",
                "options": [
                    "IP to MAC",
                    "Domain names to IP addresses",
                    "Private to public IP",
                    "Ports to services"
                ],
                "answer": 2,
                "en": "DNS resolves names into IP addresses.",
                "ar": "DNS بيحول اسم الموقع لعنوان IP."
            },
            {
                "q": "Default gateway is used when?",
                "options": [
                    "Talking to same subnet",
                    "Talking outside the local network",
                    "Printing",
                    "Getting an IP"
                ],
                "answer": 2,
                "en": "Off-network traffic goes via the gateway.",
                "ar": "أي كلام بره الشبكة بيعدي على الجيت واي."
            },
            {
                "q": "Which protocol is connectionless?",
                "options": [
                    "TCP",
                    "UDP",
                    "FTP",
                    "SSH"
                ],
                "answer": 2,
                "en": "UDP sends without establishing a connection.",
                "ar": "UDP بيبعت من غير ما يفتح اتصال."
            },
            {
                "q": "A switch forwards frames using?",
                "options": [
                    "IP addresses",
                    "MAC addresses",
                    "Port numbers",
                    "Domain names"
                ],
                "answer": 2,
                "en": "Switches use MAC address tables.",
                "ar": "السويتش بيشتغل بعناوين MAC."
            },
            {
                "q": "Which port does HTTPS use?",
                "options": [
                    "80",
                    "443",
                    "53",
                    "3389"
                ],
                "answer": 2,
                "en": "HTTPS runs on TCP 443.",
                "ar": "HTTPS على بورت 443."
            },
            {
                "q": "NAT is used to?",
                "options": [
                    "Assign IPs",
                    "Translate private IPs to public",
                    "Resolve names",
                    "Block viruses"
                ],
                "answer": 2,
                "en": "NAT maps private addresses to public ones.",
                "ar": "NAT بيترجم العناوين الخاصة لعامة."
            },
            {
                "q": "Ping uses which protocol?",
                "options": [
                    "TCP",
                    "UDP",
                    "ICMP",
                    "ARP"
                ],
                "answer": 3,
                "en": "Ping sends ICMP echo requests.",
                "ar": "Ping بيستخدم ICMP."
            },
            {
                "q": "A 169.254.x.x address means?",
                "options": [
                    "Static IP",
                    "DHCP failed",
                    "VPN connected",
                    "DNS error"
                ],
                "answer": 2,
                "en": "APIPA appears when DHCP does not answer.",
                "ar": "العنوان ده معناه DHCP ما ردش."
            }
        ]
    },
    {
        "id": "subnet",
        "ar": "subnet وIP",
        "en": "Subnets and IP",
        "questions": [
            {
                "q": "How many usable hosts in /24?",
                "options": [
                    "256",
                    "254",
                    "255",
                    "128"
                ],
                "answer": 2,
                "en": "2^8 minus network and broadcast.",
                "ar": "254 host بعد خصم الشبكة وbroadcast."
            },
            {
                "q": "Subnet mask of /26?",
                "options": [
                    "255.255.255.128",
                    "255.255.255.192",
                    "255.255.255.224",
                    "255.255.255.0"
                ],
                "answer": 2,
                "en": "/26 equals 255.255.255.192.",
                "ar": "ماسك /26 هو 192 في آخر أوكتيت."
            },
            {
                "q": "Network address of 192.168.1.130/26?",
                "options": [
                    ".0",
                    ".64",
                    ".128",
                    ".192"
                ],
                "answer": 3,
                "en": "Blocks of 64, 130 falls in .128.",
                "ar": "البلوكات 64 و128 و192، و130 واقع في بلوك 128."
            },
            {
                "q": "Broadcast of 192.168.1.130/26?",
                "options": [
                    ".191",
                    ".255",
                    ".159",
                    ".127"
                ],
                "answer": 1,
                "en": "Last address of the .128 block.",
                "ar": "آخر عنوان في البلوك هو 191."
            },
            {
                "q": "Which is a private IP?",
                "options": [
                    "8.8.8.8",
                    "172.16.0.5",
                    "1.1.1.1",
                    "203.0.113.5"
                ],
                "answer": 2,
                "en": "172.16.0.0/12 is private range.",
                "ar": "172.16 من العناوين الخاصة."
            },
            {
                "q": "Usable hosts in /30?",
                "options": [
                    "4",
                    "2",
                    "6",
                    "14"
                ],
                "answer": 2,
                "en": "/30 is classic point-to-point size.",
                "ar": "/30 بيدي hostين للروابط."
            },
            {
                "q": "Wildcard mask of /24?",
                "options": [
                    "0.0.0.255",
                    "255.255.255.0",
                    "0.0.255.255",
                    "255.0.0.0"
                ],
                "answer": 1,
                "en": "Wildcard is the inverse of the mask.",
                "ar": "الوايلد كارد عكس الماسك."
            },
            {
                "q": "First usable host of 10.0.0.0/8?",
                "options": [
                    "10.0.0.0",
                    "10.0.0.1",
                    "10.0.1.0",
                    "10.255.255.254"
                ],
                "answer": 2,
                "en": "Network address plus one.",
                "ar": "أول host بعد عنوان الشبكة بواحد."
            },
            {
                "q": "/32 means?",
                "options": [
                    "Whole network",
                    "One single host",
                    "Broadcast",
                    "No hosts"
                ],
                "answer": 2,
                "en": "/32 identifies exactly one address.",
                "ar": "/32 عنوان جهاز واحد بس."
            },
            {
                "q": "Two hosts same /24 can talk directly if?",
                "options": [
                    "Same gateway",
                    "Same subnet",
                    "Same DNS",
                    "Same switch only"
                ],
                "answer": 2,
                "en": "Same subnet means direct delivery.",
                "ar": "نفس subnet يعني توصيل مباشر."
            }
        ]
    },
    {
        "id": "troubleshooting",
        "ar": "تشخيص أعطال",
        "en": "Troubleshooting",
        "questions": [
            {
                "q": "A user says \"no internet\" but others work. First check?",
                "options": [
                    "Restart the router",
                    "Check their cable or Wi-Fi and IP settings",
                    "Reinstall Windows",
                    "Change DNS for everyone"
                ],
                "answer": 2,
                "en": "Start with the affected device, not the whole network.",
                "ar": "ابدأ بالجهاز اللي فيه المشكلة مش الشبكة كلها."
            },
            {
                "q": "Ping to the gateway works, ping to 8.8.8.8 fails. Likely problem?",
                "options": [
                    "Local cable",
                    "Beyond the gateway: WAN or ISP",
                    "DNS only",
                    "Printer driver"
                ],
                "answer": 2,
                "en": "Local network is fine; the fault is past the gateway.",
                "ar": "الشبكة المحلية سليمة والعطل بعد gateway."
            },
            {
                "q": "Websites fail by name but ping by IP works. Suspect?",
                "options": [
                    "DHCP",
                    "DNS",
                    "NAT",
                    "Switch port"
                ],
                "answer": 2,
                "en": "Name resolution failing points to DNS.",
                "ar": "الاسم مش بيتحل يبقى DNS."
            },
            {
                "q": "Intermittent drops on Wi-Fi in one room only. First suspect?",
                "options": [
                    "ISP outage",
                    "Weak signal or interference",
                    "Expired password",
                    "Full disk"
                ],
                "answer": 2,
                "en": "One-room drops usually mean coverage or interference.",
                "ar": "القطع في أوضة واحدة غالبًا إشارة ضعيفة أو تشويش."
            },
            {
                "q": "A PC got 169.254.x.x. Best first step?",
                "options": [
                    "Set a static public IP",
                    "Check cable/switch port and DHCP service",
                    "Flush DNS",
                    "Update browser"
                ],
                "answer": 2,
                "en": "APIPA means DHCP never answered; check link and server.",
                "ar": "العنوان ده يعني DHCP ما ردش، شيك على الوصلة والسيرفر."
            },
            {
                "q": "Which command shows the path packets take?",
                "options": [
                    "ipconfig",
                    "tracert",
                    "nslookup",
                    "netstat"
                ],
                "answer": 2,
                "en": "tracert lists each hop to the destination.",
                "ar": "tracert بيوريك الطريق خطوة خطوة."
            },
            {
                "q": "Slow internet only at peak hours on ADSL. Most likely?",
                "options": [
                    "Line congestion or noise",
                    "Wrong subnet mask",
                    "DNS cache",
                    "Monitor resolution"
                ],
                "answer": 1,
                "en": "Peak-hour slowness suggests congestion or line quality.",
                "ar": "البطء وقت الذروة غالبًا زحمة أو جودة خط."
            },
            {
                "q": "Before escalating a ticket, you should document?",
                "options": [
                    "Only the user name",
                    "Symptoms, checks done, and results",
                    "Your opinion of the user",
                    "Nothing"
                ],
                "answer": 2,
                "en": "Escalation needs symptoms and tests already done.",
                "ar": "التصعيد محتاج الأعراض والفحوصات اللي اتعملت ونتايجها."
            },
            {
                "q": "One printer stopped printing for everyone. First check?",
                "options": [
                    "Reinstall drivers on all PCs",
                    "Printer power, paper, and its IP",
                    "Change the gateway",
                    "Format the print server"
                ],
                "answer": 2,
                "en": "Check the printer itself and whether its IP changed.",
                "ar": "شيك على الطابعة نفسها وعنوانها اتغير ولا لأ."
            },
            {
                "q": "User changed nothing but \"it worked yesterday\". Best approach?",
                "options": [
                    "Believe nothing changed",
                    "Ask what changed: updates, new device, moved desk",
                    "Replace the PC",
                    "Close the ticket"
                ],
                "answer": 2,
                "en": "Something always changed; find it by asking.",
                "ar": "دايمًا في حاجة اتغيرت، اسأل عشان توصلها."
            }
        ]
    },
    {
        "id": "windows-ad",
        "ar": "ويندوز وأكتيف دايركتوري",
        "en": "Windows and Active Directory",
        "questions": [
            {
                "q": "What does Active Directory mainly provide?",
                "options": [
                    "Antivirus",
                    "Central user accounts and authentication",
                    "Internet access",
                    "Backups"
                ],
                "answer": 2,
                "en": "AD centralizes accounts, logon, and policies.",
                "ar": "AD بيجمع الحسابات والدخول والسياسات في مكان واحد."
            },
            {
                "q": "A domain user forgot their password. Help desk should?",
                "options": [
                    "Share the admin password",
                    "Reset it in AD and force change at next logon",
                    "Create a local account",
                    "Reinstall Windows"
                ],
                "answer": 2,
                "en": "Reset in AD and require a new password at logon.",
                "ar": "اعمل إعادة تعيين للباسورد من AD وخليه يغيرها أول دخول."
            },
            {
                "q": "Group Policy is used to?",
                "options": [
                    "Speed up Wi-Fi",
                    "Apply settings and restrictions to users/computers",
                    "Assign IP addresses",
                    "Print documents"
                ],
                "answer": 2,
                "en": "GPOs push settings and restrictions centrally.",
                "ar": "GPO بتطبق إعدادات وقيود على المستخدمين والأجهزة."
            },
            {
                "q": "Which command forces a Group Policy refresh?",
                "options": [
                    "gpupdate /force",
                    "ipconfig /renew",
                    "sfc /scannow",
                    "chkdsk"
                ],
                "answer": 1,
                "en": "gpupdate /force reapplies policies immediately.",
                "ar": "الأمر ده بيجدد تطبيق السياسات فورًا."
            },
            {
                "q": "An OU (Organizational Unit) is for?",
                "options": [
                    "Storing files",
                    "Organizing objects to apply policy and delegate control",
                    "Routing traffic",
                    "DNS zones"
                ],
                "answer": 2,
                "en": "OUs organize AD objects for policy and delegation.",
                "ar": "OU لتنظيم العناصر وتطبيق السياسات وتفويض الإدارة."
            },
            {
                "q": "Safe Mode is useful when?",
                "options": [
                    "PC is slow on Wi-Fi",
                    "A driver or update prevents normal boot",
                    "Password expired",
                    "Printer offline"
                ],
                "answer": 2,
                "en": "Safe Mode loads minimal drivers to isolate faults.",
                "ar": "الوضع الآمن بيحمل أقل تعريفات عشان تعزل العطل."
            },
            {
                "q": "Which tool shows which process eats CPU/RAM?",
                "options": [
                    "Disk Cleanup",
                    "Task Manager",
                    "Device Manager",
                    "Event Viewer"
                ],
                "answer": 2,
                "en": "Task Manager shows live resource usage.",
                "ar": "Task Manager بيوريك مين واكل المعالج والرام."
            },
            {
                "q": "A locked AD account usually means?",
                "options": [
                    "PC is broken",
                    "Too many failed logon attempts",
                    "License expired",
                    "DNS failure"
                ],
                "answer": 2,
                "en": "Lockout follows repeated wrong passwords.",
                "ar": "القفل بيحصل بعد محاولات دخول غلط كتير."
            },
            {
                "q": "BitLocker provides?",
                "options": [
                    "Disk encryption",
                    "Faster boot",
                    "Remote desktop",
                    "File sharing"
                ],
                "answer": 1,
                "en": "BitLocker encrypts the whole drive.",
                "ar": "BitLocker بيشفر القرص كله."
            },
            {
                "q": "Before joining a PC to the domain, it needs?",
                "options": [
                    "A static public IP",
                    "Correct DNS pointing to the domain controller",
                    "Antivirus removed",
                    "A printer installed"
                ],
                "answer": 2,
                "en": "Domain join depends on DNS finding the DC.",
                "ar": "الانضمام للدومين معتمد على DNS يوصل للكنترولر."
            }
        ]
    },
    {
        "id": "interview",
        "ar": "أسئلة مقابلة وسلوك",
        "en": "Interview and soft skills",
        "questions": [
            {
                "q": "An angry user calls about a repeated fault. First move?",
                "options": [
                    "Interrupt with the fix",
                    "Listen fully, acknowledge, then troubleshoot",
                    "Transfer immediately",
                    "Blame the previous technician"
                ],
                "answer": 2,
                "en": "Listening first calms the user and reveals the real issue.",
                "ar": "اسمع للآخر واعترف بالمشكلة وبعدين صلح."
            },
            {
                "q": "You don't know the answer in an interview. Best response?",
                "options": [
                    "Guess confidently",
                    "Explain how you would find it",
                    "Stay silent",
                    "Change the topic"
                ],
                "answer": 2,
                "en": "Showing your method beats guessing.",
                "ar": "اشرح هتدور إزاي أحسن من التخمين."
            },
            {
                "q": "SLA means?",
                "options": [
                    "A type of cable",
                    "Agreed response/resolution times",
                    "A Windows service",
                    "A subnet size"
                ],
                "answer": 2,
                "en": "SLA sets the promised response and fix times.",
                "ar": "SLA هي أزمنة الاستجابة والحل المتفق عليها."
            },
            {
                "q": "Two urgent tickets arrive together. You should?",
                "options": [
                    "Do the easier one first always",
                    "Prioritize by impact and SLA, communicate with both",
                    "Ignore one",
                    "Ask users to decide"
                ],
                "answer": 2,
                "en": "Impact and SLA decide order; keep both users informed.",
                "ar": "الأولوية بالأثر و SLA وبلغ الاتنين."
            },
            {
                "q": "After fixing an issue, before closing the ticket?",
                "options": [
                    "Close immediately",
                    "Confirm with the user and document the solution",
                    "Delete the ticket",
                    "Restart their PC again"
                ],
                "answer": 2,
                "en": "Confirm the fix and document it for next time.",
                "ar": "اتأكد من المستخدم ووثق الحل."
            },
            {
                "q": "A user asks you to bypass security policy \"just this once\". You?",
                "options": [
                    "Do it quietly",
                    "Refuse politely and offer the approved route",
                    "Ask a colleague to do it",
                    "Ignore the request"
                ],
                "answer": 2,
                "en": "Never bypass policy; offer the approved path.",
                "ar": "ما تتجاوزش السياسة، واعرض الطريق المعتمد."
            },
            {
                "q": "How do you explain a DNS fault to a non-technical user?",
                "options": [
                    "With protocol details",
                    "\"The phonebook that finds websites isn't answering\"",
                    "Say it's unfixable",
                    "Use only English terms"
                ],
                "answer": 2,
                "en": "A simple analogy explains without jargon.",
                "ar": "تشبيه بسيط يفهم من غير مصطلحات."
            },
            {
                "q": "Your fix didn't work and the user is waiting. Best step?",
                "options": [
                    "Pretend it worked",
                    "Say so honestly, escalate with your findings",
                    "Close and reopen later",
                    "Blame the network"
                ],
                "answer": 2,
                "en": "Honesty plus documented escalation keeps trust.",
                "ar": "الصراحة والتصعيد الموثق بيحافظوا على الثقة."
            },
            {
                "q": "Why document solutions in a knowledge base?",
                "options": [
                    "Extra paperwork",
                    "The next person solves it faster",
                    "To impress managers only",
                    "No reason"
                ],
                "answer": 2,
                "en": "Documented fixes make the whole team faster.",
                "ar": "الحل الموثق بيخلي الفريق كله أسرع."
            },
            {
                "q": "Best way to keep learning on the job?",
                "options": [
                    "Wait for training only",
                    "Lab practice, certs, and reviewing real tickets",
                    "Copy colleagues blindly",
                    "Avoid new tasks"
                ],
                "answer": 2,
                "en": "Labs, certs, and real cases build skill fastest.",
                "ar": "المعمل والشهادات والحالات الحقيقية أسرع طريق."
            }
        ]
    }
];
