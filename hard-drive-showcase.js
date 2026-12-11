// Asset: hard_drive_showcase | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Precision 3.5" mechanical hard drive showcase with spinning magnetic platter stack,
// articulated actuator arm, clear inspection window, detailed rear SATA PCB, and optional plinth.

export const meta = {
    id: 'hard_drive_showcase',
    name: 'Precision Hard Drive Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'hardware_cutaway', 'rotary_platter'],
    sceneTags: ['hardware', 'hard_drive', 'hdd', 'storage', 'electronics', 'ecommerce', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'enterprise_silver', options: ['enterprise_silver', 'obsidian_pro', 'copper_archive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        driveThickness: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        platterCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Enterprise Silver HDD', values: { colorway: 'enterprise_silver', accentColor: '', driveThickness: 0.18, platterCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Obsidian Desktop', values: { colorway: 'obsidian_pro', accentColor: '', driveThickness: 0.14, platterCount: 1, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Copper Archive 3-Platter', values: { colorway: 'copper_archive', accentColor: '', driveThickness: 0.24, platterCount: 3, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', driveThickness: 0.20, platterCount: 2, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Freestanding RAID Array', values: { colorway: 'enterprise_silver', accentColor: '#FF9E2C', driveThickness: 0.22, platterCount: 3, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['solid_state_drive_nvme', 'desktop_gpu_showcase', 'mechanical_keyboard_pro', 'external_raid_enclosure'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['enterprise_silver', 'obsidian_pro', 'copper_archive'], 'enterprise_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const driveThickness = clamp(options.driveThickness, 0.14, 0.24, 0.18);
    const platterCount = clampInt(options.platterCount, 1, 3, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, driveThickness, platterCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        enterprise_silver: {
            chassis: '#C4CDD8', cavity: '#262C36', platter: '#DCE6F2',
            hardware: '#D4A24C', copper: '#C97B42', plinth: '#232830',
            pcb: '#1E5B45', glow: '#00E5FF'
        },
        obsidian_pro: {
            chassis: '#353C47', cavity: '#1B1F27', platter: '#B8C6D8',
            hardware: '#B8C4D0', copper: '#D48A4C', plinth: '#1E222A',
            pcb: '#1A3E52', glow: '#00E5FF'
        },
        copper_archive: {
            chassis: '#5C5048', cavity: '#24201E', platter: '#E6D8C8',
            hardware: '#D4A24C', copper: '#D67F45', plinth: '#2A231F',
            pcb: '#264F3D', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.enterprise_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const driveD = driveThickness * S;
    const bodyCoreD = driveD * 0.54;
    const cavityD = driveD * 0.48;
    const recessDepth = cavityD * 0.66;
    const plinthH = 0.14 * S;
    const cradleLift = hasPedestal ? (plinthH + 0.08 * S) : (0.032 * S);
    const driveH = 0.94 * S;
    const driveW = 0.70 * S;
    const cavityW = driveW * 0.84;
    const cavityH = driveH * 0.84;
    const cavityZ = bodyCoreD * 0.5 + cavityD * 0.5 - 0.008 * S;
    const cavityBackZ = cavityZ + cavityD * 0.5 - recessDepth;
    const cavityFrontZ = cavityZ + cavityD * 0.5;

    const L = strictLayout({
        S,
        driveW,
        driveH,
        driveD,
        bodyCoreD,
        cavityW,
        cavityH,
        cavityD,
        recessDepth,
        cavityZ,
        cavityBackZ,
        cavityFrontZ,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.54 * S,
        cradleLift,
        driveCenterY: cradleLift + driveH * 0.5,
        platterCenterY: 0.095 * S,
        platterBaseZ: cavityBackZ + 0.010 * S,
        rPlatter: 0.245 * S,
        rSpindle: 0.072 * S,
        actuatorX: -0.175 * S,
        actuatorY: -0.235 * S,
        rBearing: 0.046 * S,
        pcbW: driveW * 0.78,
        pcbH: driveH * 0.56,
        pcbD: 0.018 * S,
        pcbZ: -bodyCoreD * 0.5 - 0.012 * S
    });

    const matChassis = makeMat('mat_hdd_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.30, metalness: 0.52,
        hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matCavity = makeMat('mat_hdd_cavity', 'secondary_trim', {
        color: pal.cavity, roughness: 0.78, metalness: 0.12
    });
    const matPlatter = makeMat('mat_hdd_platter', 'metal_hardware', {
        color: pal.platter, roughness: 0.14, metalness: 0.58,
        hdrMetalness: 0.92, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matHardware = makeMat('mat_hdd_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_hdd_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_hdd_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPcb = makeMat('mat_hdd_pcb', 'secondary_trim', {
        color: pal.pcb, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_hdd_glass', 'glass_clear', {
        color: '#A8DDF5', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.22, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_hdd_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.enterprise_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hdd_chassis) matByName.mat_hdd_chassis.color.set(p.chassis);
        if (matByName.mat_hdd_cavity) matByName.mat_hdd_cavity.color.set(p.cavity);
        if (matByName.mat_hdd_platter) matByName.mat_hdd_platter.color.set(p.platter);
        if (matByName.mat_hdd_hardware) matByName.mat_hdd_hardware.color.set(p.hardware);
        if (matByName.mat_hdd_copper) matByName.mat_hdd_copper.color.set(p.copper);
        if (matByName.mat_hdd_plinth) matByName.mat_hdd_plinth.color.set(p.plinth);
        if (matByName.mat_hdd_pcb) matByName.mat_hdd_pcb.color.set(p.pcb);
        if (matByName.mat_hdd_glow) {
            matByName.mat_hdd_glow.color.set(g);
            setDayEmissive(matByName.mat_hdd_glow, g, 0.35);
            setNightEmissive(matByName.mat_hdd_glow, g, 1.55);
        }
    });

    // ---- Pedestal & Spec Plaque (Structure Toggle) ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'hdd_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const pFootGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`hdd_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matHardware);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        pFootGeo.dispose();

        const cradleBase = markNamedPart(makeMesh(
            'hdd_cradle_base',
            makeRoundedBox(L.driveW * 0.88, 0.10 * S, L.driveD + 0.08 * S, 0.020 * S, 2, 2.55),
            matChassis
        ));
        cradleBase.position.set(0, L.plinthH + 0.040 * S, 0);
        animGroup.add(cradleBase);

        const cheekGeo = makeRoundedBox(0.055 * S, 0.16 * S, L.driveD + 0.06 * S, 0.014 * S, 2, 2.55);
        for (const sx of [-1, 1]) {
            const cheek = makeMesh(`hdd_cradle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matHardware);
            cheek.position.set(sx * (L.driveW * 0.45), L.plinthH + 0.095 * S, 0);
            animGroup.add(cheek);
        }
        cheekGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'hdd_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matHardware
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_hdd_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121720';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(`HDD ${platterCount * 6}TB · 7200RPM`, 30, h * 0.38, w - 60);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(30, h * 0.66, (w - 60) * 0.68, 18);
            ctx2d.fillStyle = '#384354';
            ctx2d.fillRect(30 + (w - 60) * 0.68, h * 0.66, (w - 60) * 0.32, 18);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
        mountSurfaceDecal('hdd_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- Main Hard Drive Assembly Host ----
    const driveRoot = mountPivotAtLocal('drive_root_pivot', animGroup, [0, L.driveCenterY, 0], {
        role: 'showcase_body', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const driveHost = makeOffsetGroup(driveRoot, 'drive_tilt_offset', {
        rot: [hasPedestal ? -0.10 : 0, 0, 0],
        pos: [0, 0, 0]
    });

    // Primary die-cast aluminum chassis core
    const chassisBody = markNamedPart(makeMesh(
        'hdd_chassis_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.driveW, L.driveH, L.bodyCoreD, 0.042 * S, 3, 2.55)),
        matChassis
    ));
    driveHost.add(chassisBody);

    // Side cooling fins & mounting thread bosses (left & right edges)
    const finGeo = makeRoundedBox(0.024 * S, 0.022 * S, L.bodyCoreD * 0.72, 0.006 * S, 1, 2.4);
    const bossGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.024 * S, 8);
    bossGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const fy = (-0.24 + i * 0.16) * S;
            const fin = makeMesh(`hdd_side_fin_${sx > 0 ? 'l' : 'r'}_${i}`, finGeo, matCavity);
            fin.position.set(sx * (L.driveW * 0.5 + 0.004 * S), fy, 0);
            driveHost.add(fin);
        }
        for (const by of [-0.34 * S, 0.34 * S]) {
            const boss = makeMesh(`hdd_mount_boss_${sx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, bossGeo, matHardware);
            boss.position.set(sx * (L.driveW * 0.5 + 0.003 * S), by, 0);
            driveHost.add(boss);
        }
    }
    finGeo.dispose();
    bossGeo.dispose();

    // Freestanding rubber isolation feet when pedestal is disabled
    if (!hasPedestal) {
        const rFootGeo = makeRoundedBox(0.11 * S, 0.040 * S, L.driveD * 0.78, 0.012 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const foot = makeMesh(`hdd_desk_foot_${sx > 0 ? 'l' : 'r'}`, rFootGeo, matPlinth);
            foot.position.set(sx * (L.driveW * 0.34), -L.driveH * 0.5 - 0.012 * S, 0.012 * S);
            driveHost.add(foot);
        }
        rFootGeo.dispose();
    }

    // Top-edge breather filter & serial plate (top-down polish)
    const breatherCap = makeMesh(
        'hdd_breather_port',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [0.024 * S, 0.018 * S], [0, 0.018 * S]], lodSeg(14, 10)),
        matHardware
    );
    breatherCap.position.set(0.18 * S, L.driveH * 0.5 - 0.004 * S, 0);
    const topStrip = makeMesh('hdd_top_trim_bar', makeRoundedBox(L.driveW * 0.42, 0.018 * S, L.bodyCoreD * 0.56, 0.006 * S, 1, 2.4), matCavity);
    topStrip.position.set(-0.08 * S, L.driveH * 0.5 + 0.002 * S, 0);
    driveHost.add(breatherCap, topStrip);

    // ---- Front Recessed Platter Chamber (+Z) ----
    const platterCavity = markNamedPart(makeMesh(
        'hdd_platter_cavity',
        makeRecessedPanel(L.cavityW, L.cavityH, L.cavityD, 0.040 * S, L.recessDepth, 0.009 * S),
        matCavity
    ));
    platterCavity.position.set(0, 0, L.cavityZ);
    driveHost.add(platterCavity);

    // Corner Torx bezel bolts & top-right status LED bar
    const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.012 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [
        [-L.cavityW * 0.46, L.cavityH * 0.46],
        [L.cavityW * 0.46, L.cavityH * 0.46],
        [-L.cavityW * 0.46, 0],
        [L.cavityW * 0.46, 0],
        [-L.cavityW * 0.46, -L.cavityH * 0.46],
        [L.cavityW * 0.46, -L.cavityH * 0.46]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`hdd_bezel_bolt_${i}`, boltGeo, matHardware);
        bolt.position.set(boltCoords[i][0], boltCoords[i][1], L.cavityFrontZ + 0.002 * S);
        driveHost.add(bolt);
    }
    boltGeo.dispose();

    const statusLed = markNamedPart(makeMesh(
        'hdd_status_led_bar',
        makeRoundedBox(0.11 * S, 0.020 * S, 0.014 * S, 0.005 * S, 1, 2.4),
        matGlow,
        false
    ));
    statusLed.position.set(L.cavityW * 0.30, L.cavityH * 0.465, L.cavityFrontZ + 0.003 * S);
    driveHost.add(statusLed);

    // ---- Spinning Magnetic Platter Stack (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', driveHost, [0, L.platterCenterY, L.platterBaseZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const availableStackZ = Math.max(0.022 * S, (L.cavityFrontZ - 0.020 * S) - L.platterBaseZ);
    const platterStepZ = platterCount > 1 ? Math.min(0.014 * S, availableStackZ / (platterCount + 0.6)) : 0;
    const platterThick = Math.min(0.008 * S, availableStackZ * 0.34);

    const platterGeo = makeLatheProfile([
        [0, 0],
        [L.rPlatter * 0.97, 0],
        [L.rPlatter, platterThick * 0.35],
        [L.rPlatter, platterThick * 0.65],
        [L.rPlatter * 0.97, platterThick],
        [0, platterThick]
    ], lodSeg(32, 20));
    platterGeo.rotateX(Math.PI * 0.5);

    const spacerGeo = makeLatheProfile([
        [0, 0],
        [L.rSpindle * 1.16, 0],
        [L.rSpindle * 1.16, Math.max(0.004 * S, platterStepZ - platterThick + 0.002 * S)],
        [0, Math.max(0.004 * S, platterStepZ - platterThick + 0.002 * S)]
    ], lodSeg(20, 12));
    spacerGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < platterCount; i++) {
        const pz = i * platterStepZ;
        const disk = markNamedPart(makeMesh(`hdd_magnetic_platter_${i + 1}`, platterGeo, matPlatter));
        disk.position.set(0, 0, pz);
        corePivot.add(disk);
        if (i < platterCount - 1) {
            const spacer = makeMesh(`hdd_platter_spacer_${i + 1}`, spacerGeo, matCavity);
            spacer.position.set(0, 0, pz + platterThick * 0.85);
            corePivot.add(spacer);
        }
    }
    platterGeo.dispose();
    spacerGeo.dispose();

    const topPlatterZ = (platterCount - 1) * platterStepZ + platterThick;

    // Spindle clamp hub & 6 radial screws
    const clampGeo = makeLatheProfile([
        [0, 0],
        [L.rSpindle, 0],
        [L.rSpindle, 0.011 * S],
        [L.rSpindle * 0.78, 0.016 * S],
        [0.022 * S, 0.016 * S],
        [0.018 * S, 0.010 * S],
        [0, 0.010 * S]
    ], lodSeg(22, 14));
    clampGeo.rotateX(Math.PI * 0.5);
    const spindleClamp = markNamedPart(makeMesh('hdd_spindle_clamp', clampGeo, matHardware));
    spindleClamp.position.set(0, 0, topPlatterZ - 0.002 * S);
    corePivot.add(spindleClamp);
    clampGeo.dispose();

    const hubScrewGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 6);
    hubScrewGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const screw = makeMesh(`hdd_spindle_screw_${i}`, hubScrewGeo, matCavity);
        screw.position.set(Math.cos(ang) * L.rSpindle * 0.64, Math.sin(ang) * L.rSpindle * 0.64, topPlatterZ + 0.013 * S);
        corePivot.add(screw);
    }
    hubScrewGeo.dispose();

    // Subtle localized optical track ring on top platter
    const trackRingGeo = new THREE.TorusGeometry(L.rPlatter * 0.84, 0.0038 * S, 6, lodSeg(32, 20));
    const trackRing = makeMesh('hdd_optical_track_ring', trackRingGeo, matGlow, false);
    trackRing.position.set(0, 0, topPlatterZ + 0.002 * S);
    corePivot.add(trackRing);
    trackRingGeo.dispose();

    // ---- Articulated Read/Write Actuator Arm & Voice Coil (actuator_pivot) ----
    const actuatorPivot = markNamedPart(mountPivotAtLocal('actuator_pivot', driveHost, [L.actuatorX, L.actuatorY, L.platterBaseZ + 0.004 * S], {
        role: 'actuator_arm', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-18, 22] },
        idleMotion: { swayAmpDeg: 7, swayHz: 1.5 }
    }));

    const bearingGeo = makeLatheProfile([
        [0, 0],
        [L.rBearing, 0],
        [L.rBearing, topPlatterZ + 0.012 * S],
        [L.rBearing * 0.72, topPlatterZ + 0.018 * S],
        [0, topPlatterZ + 0.018 * S]
    ], lodSeg(18, 12));
    bearingGeo.rotateX(Math.PI * 0.5);
    actuatorPivot.add(makeMesh('hdd_actuator_bearing', bearingGeo, matHardware));
    bearingGeo.dispose();

    // Tapered E-block read/write arm profile
    const armPts = [
        [-0.022 * S, -0.022 * S],
        [0.032 * S, -0.014 * S],
        [0.195 * S, 0.145 * S],
        [0.240 * S, 0.205 * S],
        [0.228 * S, 0.218 * S],
        [0.155 * S, 0.175 * S],
        [-0.018 * S, 0.030 * S]
    ];
    const armGeo = makeBeveledExtrude(armPts, 0.009 * S, 0.0025 * S, { bevelSegments: 2 });
    const headTipGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.3);
    for (let i = 0; i < platterCount; i++) {
        const az = i * platterStepZ + platterThick + 0.003 * S;
        const armMesh = markNamedPart(makeMesh(`hdd_actuator_arm_${i + 1}`, armGeo, matChassis));
        armMesh.position.set(0, 0, az);
        const headTip = makeMesh(`hdd_read_head_${i + 1}`, headTipGeo, matCopper);
        headTip.position.set(0.232 * S, 0.210 * S, az);
        headTip.rotation.z = 0.72;
        actuatorPivot.add(armMesh, headTip);
    }
    armGeo.dispose();
    headTipGeo.dispose();

    // Copper voice-coil tail yoke
    const coilPts = [
        [-0.068 * S, -0.085 * S],
        [0.036 * S, -0.105 * S],
        [0.056 * S, -0.042 * S],
        [0.018 * S, -0.020 * S],
        [-0.030 * S, -0.020 * S],
        [-0.072 * S, -0.045 * S]
    ];
    const coilMesh = markNamedPart(makeMesh(
        'hdd_voice_coil_winding',
        makeBeveledExtrude(coilPts, 0.018 * S, 0.004 * S, { bevelSegments: 2 }),
        matCopper
    ));
    coilMesh.position.set(0, 0, 0.008 * S);
    actuatorPivot.add(coilMesh);

    // Static neodymium magnet yoke plate & head parking ramp inside cavity
    const magnetYoke = makeMesh(
        'hdd_magnet_yoke',
        makeRoundedBox(0.18 * S, 0.11 * S, 0.014 * S, 0.012 * S, 2, 2.4),
        matHardware
    );
    magnetYoke.position.set(L.actuatorX + 0.015 * S, L.actuatorY - 0.068 * S, L.platterBaseZ + 0.004 * S);
    magnetYoke.rotation.z = -0.22;
    const parkRamp = makeMesh(
        'hdd_head_park_ramp',
        makeRoundedBox(0.055 * S, 0.095 * S, 0.022 * S, 0.008 * S, 2, 2.4),
        matPlinth
    );
    parkRamp.position.set(L.cavityW * 0.34, -0.11 * S, L.platterBaseZ + 0.012 * S);
    driveHost.add(magnetYoke, parkRamp);

    // Protective front acrylic inspection window
    const glassWindow = markNamedPart(makeMesh(
        'hdd_inspection_window',
        makeRoundedBox(L.cavityW * 0.87, L.cavityH * 0.87, 0.008 * S, 0.003 * S, 1, 2.4),
        matGlass,
        false
    ));
    glassWindow.position.set(0, 0, L.cavityFrontZ - 0.007 * S);
    driveHost.add(glassWindow);

    // ---- Rear Logic PCB, Surface-Mount ICs & SATA Connectors (-Z Back 3/4 Polish) ----
    const pcbBoard = markNamedPart(makeMesh(
        'hdd_logic_pcb',
        makeRoundedBox(L.pcbW, L.pcbH, L.pcbD, 0.008 * S, 2, 2.4),
        matPcb
    ));
    pcbBoard.position.set(0, -0.05 * S, L.pcbZ);
    driveHost.add(pcbBoard);

    const matPcbDecal = makeCanvasDecal('mat_hdd_pcb_traces', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.pcb;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const x = 42 + i * 58;
            ctx2d.beginPath();
            ctx2d.moveTo(x, 28);
            ctx2d.lineTo(x, h * 0.45);
            ctx2d.lineTo(x + 24, h * 0.60);
            ctx2d.lineTo(x + 24, h - 32);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#E6EEF5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SATA III 6Gb/s · REV 4.2', 32, 46, w - 64);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.fillRect(32, h - 74, 150, 44);
        ctx2d.fillStyle = '#141820';
        for (let b = 0; b < 14; b++) {
            ctx2d.fillRect(42 + b * 9, h - 68, (b % 3 === 0) ? 5 : 2, 32);
        }
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.12 });
    mountSurfaceDecal('hdd_pcb_trace_face', pcbBoard, matPcbDecal, [L.pcbW * 0.90, L.pcbH * 0.90], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: driveHost
    });

    const controllerIc = markNamedPart(makeMesh(
        'hdd_ic_controller',
        makeRoundedBox(0.14 * S, 0.14 * S, 0.018 * S, 0.005 * S, 1, 2.4),
        matCavity
    ));
    controllerIc.position.set(-0.07 * S, 0.04 * S, L.pcbZ - L.pcbD * 0.5 - 0.007 * S);

    const dramIc = makeMesh(
        'hdd_ic_dram',
        makeRoundedBox(0.11 * S, 0.07 * S, 0.014 * S, 0.004 * S, 1, 2.4),
        matCavity
    );
    dramIc.position.set(0.12 * S, 0.07 * S, L.pcbZ - L.pcbD * 0.5 - 0.006 * S);

    const motorIc = makeMesh(
        'hdd_ic_motor_driver',
        makeRoundedBox(0.095 * S, 0.085 * S, 0.014 * S, 0.004 * S, 1, 2.4),
        matCavity
    );
    motorIc.position.set(0.11 * S, -0.07 * S, L.pcbZ - L.pcbD * 0.5 - 0.006 * S);
    driveHost.add(controllerIc, dramIc, motorIc);

    const rCap = 0.018 * S;
    const capGeo = new THREE.CylinderGeometry(rCap, rCap, 0.018 * S, 10);
    capGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const cap = makeMesh(`hdd_smd_cap_${i}`, capGeo, matHardware);
        cap.position.set(-0.18 * S + i * 0.055 * S, -0.19 * S, L.pcbZ - L.pcbD * 0.5 - 0.007 * S);
        driveHost.add(cap);
    }
    capGeo.dispose();

    // Rear upper die-cast ribbed structural cover (above PCB)
    const rearLabelPlate = makeMesh(
        'hdd_rear_spec_plate',
        makeRoundedBox(L.driveW * 0.78, L.driveH * 0.22, 0.014 * S, 0.008 * S, 2, 2.4),
        matHardware
    );
    rearLabelPlate.position.set(0, L.driveH * 0.32, -L.bodyCoreD * 0.5 - 0.006 * S);
    driveHost.add(rearLabelPlate);

    // Bottom-rear SATA Power + SATA Data connector shroud
    const portShroud = markNamedPart(makeMesh(
        'hdd_sata_port_shroud',
        makeRoundedBox(L.driveW * 0.72, 0.068 * S, 0.042 * S, 0.008 * S, 2, 2.4),
        matPlinth
    ));
    portShroud.position.set(0, -L.driveH * 0.41, L.pcbZ - 0.012 * S);

    const sataPowerPins = makeMesh(
        'hdd_sata_power_pins',
        makeRoundedBox(0.17 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.2),
        matHardware
    );
    sataPowerPins.position.set(-0.11 * S, -L.driveH * 0.41, L.pcbZ - 0.032 * S);

    const sataDataPins = makeMesh(
        'hdd_sata_data_pins',
        makeRoundedBox(0.095 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.2),
        matHardware
    );
    sataDataPins.position.set(0.08 * S, -L.driveH * 0.41, L.pcbZ - 0.032 * S);

    const jumperPins = makeMesh(
        'hdd_jumper_header',
        makeRoundedBox(0.055 * S, 0.024 * S, 0.016 * S, 0.003 * S, 1, 2.2),
        matCopper
    );
    jumperPins.position.set(0.19 * S, -L.driveH * 0.41, L.pcbZ - 0.030 * S);
    driveHost.add(portShroud, sataPowerPins, sataDataPins, jumperPins);

    // ---- Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.driveCenterY + L.driveH * 0.5 + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_hard_drive_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}