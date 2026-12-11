// Asset: neural_link_headset | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Sci-Fi Neural Link Headset with conformal cranial shell, flip-up AR visor, occipital core & boom sensor.
export const meta = {
    id: 'neural_link_headset',
    name: 'Neural Link Headset',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'flip_up_visor', 'neural_interface'],
    sceneTags: ['headset', 'neural', 'cyberpunk', 'sci_fi', 'visor', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_ivory', options: ['cyber_ivory', 'obsidian_stealth', 'cobalt_protocol'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasNeuralArray: { type: 'boolean', group: 'structure', default: true },
        hasSensorBoom: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cyber Ivory Linked', values: { colorway: 'cyber_ivory', fitClearance: 1.0, scale: 1.0, hasNeuralArray: true, hasSensorBoom: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Minimal Comm Band', values: { colorway: 'cobalt_protocol', fitClearance: 0.95, scale: 0.85, hasNeuralArray: false, hasSensorBoom: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Overclocked Rig', values: { colorway: 'cyber_ivory', fitClearance: 1.15, scale: 1.2, hasNeuralArray: true, hasSensorBoom: true, openAmount: 0.2, nightMode: false } },
        night_or_state: { label: 'Night Synapse Active', values: { colorway: 'obsidian_stealth', fitClearance: 1.05, scale: 1.0, hasNeuralArray: true, hasSensorBoom: true, openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Visor Up Recon', values: { colorway: 'obsidian_stealth', fitClearance: 1.0, scale: 1.05, hasNeuralArray: true, hasSensorBoom: false, openAmount: 0.9, nightMode: false } }
    },
    relatedAssets: ['cyber_agent_chibi', 'holo_data_glove', 'neural_server_rack', 'tactical_comms_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_ivory', 'obsidian_stealth', 'cobalt_protocol'], 'cyber_ivory');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasNeuralArray = options.hasNeuralArray !== undefined ? Boolean(options.hasNeuralArray) : true;
    const hasSensorBoom = options.hasSensorBoom !== undefined ? Boolean(options.hasSensorBoom) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, hasNeuralArray, hasSensorBoom, openAmount, nightMode });

    const PALETTES = {
        cyber_ivory: { shell: '#EEF5FB', trim: '#3A414A', pad: '#525964', metal: '#B8C4D0', visor: '#1A3B54', accent: '#00E5FF' },
        obsidian_stealth: { shell: '#2E333B', trim: '#1F242B', pad: '#3A414A', metal: '#D4A24C', visor: '#2A1838', accent: '#FF3B6B' },
        cobalt_protocol: { shell: '#2F6FD6', trim: '#2E333B', pad: '#525964', metal: '#B8C4D0', visor: '#1C304A', accent: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_ivory;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        innerRx: Math.max(headH * 0.46, (clr.innerRx || headH * 0.48)),
        innerRz: Math.max(headH * 0.47, (clr.innerRz || headH * 0.49)),
        earX: Math.max(headH * 0.51, (clr.innerRx || headH * 0.48) + 0.012 * S),
        earY: -headH * 0.48 - headH * 0.02,
        earZ: -headH * 0.02,
        rEarcup: 0.072 * S,
        earThick: 0.044 * S,
        visorPivotY: -headH * 0.48 + headH * 0.055,
        visorPivotZ: headH * 0.065,
        occipitalY: -headH * 0.48 - headH * 0.04,
        occipitalZ: -Math.max(headH * 0.50, (clr.innerRz || headH * 0.49) + 0.016 * S),
        rCore: 0.032 * S,
        crownTopY: -headH * 0.48 + headH * 0.55 * fitClearance
    });

    const matShell = makeMat('mat_headset_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_headset_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matPad = makeMat('mat_headset_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_headset_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVisor = makeMat('mat_headset_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_neural_core', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_earcup_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#181E26';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.82, -Math.PI * 0.75, Math.PI * 0.45);
        ctx.stroke();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.58, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rOuter * 0.64, cy + Math.sin(ang) * rOuter * 0.64);
            ctx.lineTo(cx + Math.cos(ang) * rOuter * 0.76, cy + Math.sin(ang) * rOuter * 0.76);
            ctx.stroke();
        }
        ctx.fillStyle = pal.accent;
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NL-09', cx, cy, w * 0.48);
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.15,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.accent, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_occipital_badge', (ctx, w, h) => {
        ctx.fillStyle = '#181E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NEURAL LINK', w * 0.5, h * 0.36, w * 0.82);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 30px monospace';
        ctx.fillText('SYNC 99.4%', w * 0.5, h * 0.70, w * 0.78);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.25, metalness: 0.10,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.accent, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_ivory;
        if (matByName.mat_headset_shell) matByName.mat_headset_shell.color.set(p.shell);
        if (matByName.mat_headset_trim) matByName.mat_headset_trim.color.set(p.trim);
        if (matByName.mat_headset_pad) matByName.mat_headset_pad.color.set(p.pad);
        if (matByName.mat_headset_metal) matByName.mat_headset_metal.color.set(p.metal);
        if (matByName.mat_headset_visor) matByName.mat_headset_visor.color.set(p.visor);
        if (matByName.mat_neural_core) {
            matByName.mat_neural_core.color.set(p.accent);
            setDayEmissive(matByName.mat_neural_core, p.accent, 0.28);
            setNightEmissive(matByName.mat_neural_core, p.accent, 1.45);
        }
        if (matByName.mat_earcup_dial) {
            setDayEmissive(matByName.mat_earcup_dial, p.accent, 0.18);
            setNightEmissive(matByName.mat_earcup_dial, p.accent, 0.95);
        }
        if (matByName.mat_occipital_badge) {
            setDayEmissive(matByName.mat_occipital_badge, p.accent, 0.15);
            setNightEmissive(matByName.mat_occipital_badge, p.accent, 0.85);
        }
    });

    const helmCfg = {
        style: 'open_face',
        expand: 1.07 * fitClearance,
        crownExpand: 1.09 * fitClearance,
        sideExpand: 1.08 * fitClearance,
        backExpand: 1.11 * fitClearance,
        wallThick: 0.017 * S,
        faceOpenHalfWDeg: 64,
        faceTopElevDeg: 25,
        faceBotElevDeg: -32,
        chinGuard: false,
        browPeak: 0.014 * S,
        browOverhang: 0.016 * S,
        napeFlare: 0.014 * S,
        rimBevel: 0.005 * S
    };

    const shellMesh = markNamedPart(makeMesh('headset_cranial_shell', makeHelmetShell(L.headH, helmCfg), matShell));
    shellMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(shellMesh);

    const crownPadPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const ang = (-0.42 + t * 0.84) * Math.PI;
        const px = Math.sin(ang) * (L.earX * 0.96);
        const py = L.headCenterY + Math.cos(ang) * (L.headH * 0.56 * fitClearance);
        crownPadPts.push([px, py, -0.012 * S]);
    }
    const crownBand = markNamedPart(makeMesh('headset_crown_band', makeTaperedTube(crownPadPts, 0.022 * S, 16, 10, { profile: 'strap', aspect: 1.6, normalHint: [0, 0, 1] }), matTrim));
    const crownCushion = makeMesh('headset_crown_cushion', makeTaperedTube(crownPadPts.map(([x, y, z]) => [x * 0.96, y - 0.010 * S, z]), 0.016 * S, 14, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] }), matPad);
    animGroup.add(crownBand, crownCushion);

    const earcupProfile = [
        [0, 0],
        [L.rEarcup * 0.86, 0],
        [L.rEarcup * 1.0, L.earThick * 0.25],
        [L.rEarcup * 0.96, L.earThick * 0.72],
        [L.rEarcup * 0.76, L.earThick * 0.94],
        [L.rEarcup * 0.62, L.earThick],
        [0, L.earThick]
    ];
    const earRingProfile = [
        [0, 0],
        [L.rEarcup * 0.84, 0],
        [L.rEarcup * 0.88, 0.008 * S],
        [L.rEarcup * 0.74, 0.014 * S],
        [0, 0.014 * S]
    ];

    const earHosts = {};
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cupMesh = markNamedPart(makeMesh(`earcup_housing_${tag}`, makeLatheProfile(earcupProfile, 20), matShell));
        cupMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cupMesh.position.set(sgn * (L.earX - 0.014 * S), L.earY, L.earZ);
        animGroup.add(cupMesh);
        earHosts[tag] = cupMesh;

        const padMesh = makeMesh(`earcup_pad_${tag}`, makeRoundedBox(0.022 * S, L.rEarcup * 1.75, L.rEarcup * 1.75, 0.016 * S, 2, 2.4), matPad);
        padMesh.position.set(sgn * (L.earX - 0.016 * S), L.earY, L.earZ);
        animGroup.add(padMesh);

        const bezelMesh = makeMesh(`earcup_bezel_${tag}`, makeLatheProfile(earRingProfile, 20), matMetal);
        bezelMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bezelMesh.position.set(sgn * (L.earX + L.earThick - 0.018 * S), L.earY, L.earZ);
        animGroup.add(bezelMesh);

        mountSurfaceDecal(`earcup_dial_${tag}`, bezelMesh, matDialDecal, [L.rEarcup * 1.16, L.rEarcup * 1.16], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const trunnion = makeMesh(`temple_trunnion_${tag}`, makeRoundedBox(0.036 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.4), matMetal);
        trunnion.position.set(sgn * (L.earX - 0.004 * S), L.visorPivotY, L.visorPivotZ);
        animGroup.add(trunnion);

        const ledPip = makeMesh(`temple_led_${tag}`, makeRoundedBox(0.010 * S, 0.014 * S, 0.024 * S, 0.003 * S, 2, 2.2), matCore, false);
        ledPip.position.set(sgn * (L.earX + 0.016 * S), L.visorPivotY + 0.006 * S, L.visorPivotZ - 0.008 * S);
        animGroup.add(ledPip);
        void idx;
    }

    const occipitalPack = markNamedPart(makeMesh('occipital_processor_pack', makeRecessedPanel(0.16 * S, 0.115 * S, 0.052 * S, 0.018 * S, 0.014 * S, 0.008 * S, { upAxis: '-z' }), matTrim));
    occipitalPack.position.set(0, L.occipitalY, L.occipitalZ - 0.008 * S);
    animGroup.add(occipitalPack);

    const occipitalCap = makeMesh('occipital_top_shroud', makeRoundedBox(0.132 * S, 0.032 * S, 0.046 * S, 0.009 * S, 2, 2.4), matShell);
    occipitalCap.position.set(0, L.occipitalY + 0.064 * S, L.occipitalZ - 0.004 * S);
    animGroup.add(occipitalCap);

    for (const sgn of [1, -1]) {
        const fin = makeMesh(`occipital_heatsink_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.088 * S, 0.034 * S, 0.004 * S, 2, 2.2), matMetal);
        fin.position.set(sgn * 0.078 * S, L.occipitalY, L.occipitalZ - 0.008 * S);
        animGroup.add(fin);
    }

    mountSurfaceDecal('occipital_status_decal', occipitalCap, matBadgeDecal, [0.092 * S, 0.034 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.occipitalY, L.occipitalZ - 0.034 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRing = makeMesh('occipital_core_ring', new THREE.TorusGeometry(L.rCore * 1.12, 0.006 * S, 8, 18), matMetal);
    const coreCrystal = makeMesh('occipital_core_prism', makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0)), matCore, false);
    corePivot.add(coreRing, coreCrystal);

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const visorFlipRad = -openAmount * (78 * Math.PI / 180);
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [visorFlipRad, 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'combat_goggle',
        visorThick: 0.011 * S,
        domeBulge: 0.018 * S,
        noseNotch: 0.012 * S,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    });
    const visorMesh = markNamedPart(makeMesh('neural_ar_visor', visorGeo, matVisor));
    visorOffset.add(visorMesh);

    const browBarPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const ang = (-0.34 + t * 0.68) * Math.PI;
        const rArch = L.innerRz * 1.15;
        browBarPts.push([
            Math.sin(ang) * (L.innerRx * 1.12),
            0.054 * S + Math.cos(ang) * 0.012 * S,
            Math.cos(ang) * rArch - L.visorPivotZ + 0.016 * S
        ]);
    }
    const visorBrowBar = markNamedPart(makeMesh('visor_brow_frame', makeTaperedTube(browBarPts, 0.012 * S, 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matTrim));
    const visorHudStrip = makeMesh('visor_hud_strip', makeTaperedTube(browBarPts.slice(2, 7).map(([x, y, z]) => [x, y - 0.010 * S, z + 0.008 * S]), 0.005 * S, 10, 6), matCore, false);
    const bridgeOptic = makeMesh('visor_bridge_optic', makeRoundedBox(0.036 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.3), matMetal);
    bridgeOptic.position.set(0, 0.064 * S, L.innerRz * 1.16 - L.visorPivotZ + 0.014 * S);
    visorOffset.add(visorBrowBar, visorHudStrip, bridgeOptic);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armEnd = [sgn * (L.innerRx * 1.04), 0.034 * S, L.innerRz * 0.72 - L.visorPivotZ];
        visorOffset.add(makeStrutBetween(`visor_hinge_arm_${tag}`, [sgn * (L.earX - 0.004 * S), 0, 0], armEnd, [0.012 * S, 0.009 * S], matMetal, { embed: 0.010 * S }));
    }

    const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [-L.earX - 0.006 * S, L.earY + 0.052 * S, L.earZ - 0.022 * S], {
        role: 'uplink_antenna', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-40, 20], z: [-15, 15] }
    }));
    const antennaBase = makeMesh('antenna_collar', new THREE.CylinderGeometry(0.012 * S, 0.015 * S, 0.028 * S, 8), matMetal);
    antennaBase.position.set(0, 0.008 * S, 0);
    const antennaMast = makeMesh('antenna_mast', makeTaperedTube([[0, 0.012 * S, 0], [-0.008 * S, 0.095 * S, -0.018 * S], [-0.012 * S, 0.165 * S, -0.034 * S]], [0.008 * S, 0.005 * S, 0.003 * S], 10, 8), matTrim);
    const antennaTip = makeMesh('antenna_beacon_tip', new THREE.OctahedronGeometry(0.008 * S, 0), matCore, false);
    antennaTip.position.set(-0.012 * S, 0.170 * S, -0.035 * S);
    antennaPivot.add(antennaBase, antennaMast, antennaTip);

    if (hasSensorBoom) {
        const boomPivot = markNamedPart(mountPivotAtLocal('sensor_arm_pivot', animGroup, [L.earX + 0.008 * S, L.earY - 0.026 * S, L.earZ + 0.022 * S], {
            role: 'sensor_boom', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-35, 35], y: [-25, 20] }, defaultOpenRatio: openAmount
        }));
        const boomOffset = makeOffsetGroup(boomPivot, 'sensor_arm_offset', { rot: [-openAmount * 0.42, 0, 0] });
        const boomKnuckle = makeMesh('sensor_boom_knuckle', makeRoundedBox(0.026 * S, 0.028 * S, 0.030 * S, 0.007 * S, 2, 2.3), matMetal);
        const boomPts = [
            [0, 0, 0],
            [0.018 * S, -0.012 * S, 0.088 * S],
            [-0.022 * S, -0.018 * S, 0.168 * S],
            [-0.072 * S, -0.012 * S, 0.214 * S]
        ];
        const boomTube = markNamedPart(makeMesh('sensor_boom_arm', makeTaperedTube(boomPts, [0.009 * S, 0.007 * S, 0.006 * S, 0.005 * S], 12, 8), matTrim));
        const boomPod = makeMesh('sensor_boom_optic_pod', makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.3), matShell);
        boomPod.position.set(-0.078 * S, -0.012 * S, 0.218 * S);
        const boomLens = makeMesh('sensor_boom_lens', new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 8), matCore, false);
        boomLens.rotation.x = Math.PI * 0.5;
        boomLens.position.set(-0.078 * S, -0.012 * S, 0.231 * S);
        boomOffset.add(boomKnuckle, boomTube, boomPod, boomLens);
    }

    if (hasNeuralArray) {
        const spineCrest = markNamedPart(makeMesh('neural_dorsal_spine', makeRoundedBox(0.056 * S, 0.032 * S, 0.22 * S, 0.010 * S, 2, 2.4), matShell));
        spineCrest.position.set(0, L.crownTopY + 0.006 * S, -0.024 * S);
        animGroup.add(spineCrest);

        const spineGlow = makeMesh('neural_spine_strip', makeRoundedBox(0.016 * S, 0.012 * S, 0.16 * S, 0.003 * S, 2, 2.2), matCore, false);
        spineGlow.position.set(0, L.crownTopY + 0.020 * S, -0.024 * S);
        animGroup.add(spineGlow);

        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cablePts = [
                [sgn * (L.earX - 0.006 * S), L.earY - 0.018 * S, L.earZ - 0.028 * S],
                [sgn * (L.earX * 0.88), L.occipitalY - 0.024 * S, L.occipitalZ * 0.72],
                [sgn * 0.068 * S, L.occipitalY - 0.012 * S, L.occipitalZ + 0.004 * S]
            ];
            animGroup.add(makeMesh(`neural_conduit_${tag}`, makeTaperedTube(cablePts, [0.008 * S, 0.007 * S, 0.008 * S], 12, 8), matMetal));

            for (const [nIdx, zOff] of [0.042 * S, -0.078 * S].entries()) {
                const nodePin = makeMesh(`synapse_node_${tag}_${nIdx + 1}`, new THREE.CylinderGeometry(0.008 * S, 0.010 * S, 0.014 * S, 8), matMetal);
                nodePin.position.set(sgn * 0.044 * S, L.crownTopY - 0.004 * S, zOff);
                nodePin.rotation.z = -sgn * 0.24;
                animGroup.add(nodePin);
            }
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });
    addSocket('vfx_hud', visorOffset, [0, 0.015 * S, L.innerRz * 1.18 - L.visorPivotZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([shellMesh, occipitalPack], { name: 'col_headset_shell', type: 'box', parentNode: animGroup, pad: 0.01 * S, layer: 'equipment' });
    addCollider({
        name: 'col_headset_visor', type: 'box', parentNode: visorOffset,
        center: [0, 0.01 * S, L.innerRz * 0.88 - L.visorPivotZ],
        halfExtents: [L.innerRx * 0.96, 0.075 * S, 0.055 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}