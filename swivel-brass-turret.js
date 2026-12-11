// Asset: swivel_brass_turret | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw -> barrel_pitch -> recoil + governor gear)
// Features: 360-deg brass slew ring, telescoping elevation piston, twin/siege barrel toggle, ballistic shield & circular pressure gauge

export const meta = {
    id: 'swivel_brass_turret',
    name: 'Swivel Brass Turret',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_swivel', 'pipe_ports'],
    sceneTags: ['turret', 'brass', 'steampunk', 'cannon', 'swivel', 'machinery', 'defense'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'polished_brass', options: ['polished_brass', 'oxidized_bronze', 'gunmetal_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        twinBarrel: { type: 'boolean', group: 'structure', default: true },
        hasGunShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Twin Brass Repeater', values: { colorway: 'polished_brass', accentColor: '', barrelLength: 1.0, twinBarrel: true, hasGunShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sentry Gun', values: { colorway: 'gunmetal_copper', accentColor: '', barrelLength: 0.8, twinBarrel: false, hasGunShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Twin Bastion', values: { colorway: 'oxidized_bronze', accentColor: '', barrelLength: 1.3, twinBarrel: true, hasGunShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Aether Watch', values: { colorway: 'polished_brass', accentColor: '#00E5FF', barrelLength: 1.1, twinBarrel: true, hasGunShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single Siege Cannon', values: { colorway: 'oxidized_bronze', accentColor: '#FF9E2C', barrelLength: 1.2, twinBarrel: false, hasGunShield: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brass_steam_boiler', 'clockwork_pressure_valve', 'steampunk_ammo_hopper', 'aether_searchlight_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCurvedPatch, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['polished_brass', 'oxidized_bronze', 'gunmetal_copper'], 'polished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.8, 1.3, 1.0);
    const twinBarrel = options.twinBarrel !== undefined ? Boolean(options.twinBarrel) : true;
    const hasGunShield = options.hasGunShield !== undefined ? Boolean(options.hasGunShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, twinBarrel, hasGunShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        polished_brass: { brass: '#D4A24C', iron: '#3A414A', copper: '#B86B43', base: '#2B3038', leather: '#5A3A22', glow: '#FF9E2C' },
        oxidized_bronze: { brass: '#A98A52', iron: '#2F3D3C', copper: '#7D8F7B', base: '#252A2C', leather: '#4B3220', glow: '#3FE0C5' },
        gunmetal_copper: { brass: '#C8925A', iron: '#4A5260', copper: '#C4623C', base: '#232730', leather: '#4A3324', glow: '#FF5A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.polished_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.06 * S,
        plinthH: 0.22 * S,
        plinthD: 1.06 * S,
        pedestalH: 0.34 * S,
        slewY: 0.54 * S,
        rPedestalBot: 0.44 * S,
        rPedestalTop: 0.36 * S,
        rSlew: 0.40 * S,
        rDeck: 0.42 * S,
        deckH: 0.08 * S,
        trunnionLocalY: 0.34 * S,
        trunnionLocalZ: 0.03 * S,
        cheekHalfX: 0.21 * S,
        recoilLocalZ: 0.20 * S,
        recoilStroke: 0.14 * S,
        barrelLen: 0.72 * barrelLength * S,
        rBarrel: (twinBarrel ? 0.056 : 0.082) * S,
        barrelOffsetX: 0.095 * S,
        muzzleTipZ: (0.72 * barrelLength + 0.08) * S,
        portX: 0.56 * S,
        portY: 0.34 * S,
        rGauge: 0.095 * S,
        rGear: 0.135 * S,
        rDrum: 0.16 * S,
        chimneyLocalY: 0.52 * S,
        chimneyLocalZ: -0.34 * S,
        pistonBaseY: 0.07 * S,
        pistonBaseZ: 0.26 * S,
        pistonRodY: -0.09 * S,
        pistonRodZ: 0.18 * S
    });

    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_y', weathering: roleProfile.weatheringPreset
    });
    const matBrassGearX = makeMat('mat_turret_gear_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_x', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_turret_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCopper = makeMat('mat_turret_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset
    });
    const matBase = makeMat('mat_turret_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matLeather = makeMat('mat_turret_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_gear_x) matByName.mat_turret_gear_x.color.set(p.brass);
        if (matByName.mat_turret_iron) matByName.mat_turret_iron.color.set(p.iron);
        if (matByName.mat_turret_copper) matByName.mat_turret_copper.color.set(p.copper);
        if (matByName.mat_turret_base) matByName.mat_turret_base.color.set(p.base);
        if (matByName.mat_turret_leather) matByName.mat_turret_leather.color.set(p.leather);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.28);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
    });

    // ---- 1. Static Pedestal Base (strictly below L.slewY for zero TURRET_SWEEP_CLIP) ----
    const pedestalGroup = makeGroup('turret_pedestal_group');
    animGroup.add(pedestalGroup);

    const plinthSlab = markNamedPart(makeMesh(
        'turret_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, 2.45, 0.92),
        matBase
    ));
    plinthSlab.position.set(0, L.plinthH * 0.5, 0);
    pedestalGroup.add(plinthSlab);

    const pedProfile = [
        [0, 0],
        [L.rPedestalBot, 0],
        [L.rPedestalBot, 0.06 * S],
        [L.rPedestalBot * 0.88, 0.09 * S],
        [L.rPedestalTop * 1.05, L.pedestalH - 0.06 * S],
        [L.rPedestalTop * 1.12, L.pedestalH - 0.03 * S],
        [L.rPedestalTop * 1.12, L.pedestalH],
        [0, L.pedestalH]
    ];
    const pedColumn = markNamedPart(makeMesh(
        'turret_pedestal_column',
        bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, lodSeg(16, 10))),
        matIron
    ));
    pedColumn.position.set(0, L.plinthH - 0.02 * S, 0);
    pedestalGroup.add(pedColumn);

    const footPadGeo = makeRoundedBox(0.22 * S, 0.055 * S, 0.22 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`turret_anchor_pad_${tag}`, footPadGeo, matIron);
            pad.position.set(sx * (L.plinthW * 0.39), L.plinthH + 0.015 * S, sz * (L.plinthD * 0.39));
            pedestalGroup.add(pad);

            const bolt = makeMesh(`turret_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.39), L.plinthH + 0.036 * S, sz * (L.plinthD * 0.39));
            pedestalGroup.add(bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.036 * S],
        [0.082 * S, 0.036 * S], [0.082 * S, 0.16 * S],
        [0.068 * S, 0.16 * S], [0.068 * S, 0.19 * S], [0, 0.19 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`turret_steam_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCopper);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rPedestalTop + 0.01 * S), L.portY, 0);
        pedestalGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_turret_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2D28B';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV BRASS', w * 0.5, h * 0.38, w - 48);
        ctx2d.fillStyle = '#C98A3A';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('STEAM TURRET', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.45 });
    mountSurfaceDecal('turret_front_plaque', plinthSlab, matPlaque, [0.38 * S, 0.15 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: pedestalGroup
    });

    // ---- 2. 360-deg Yaw Assembly (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlew, L.rSlew * 0.87, 0.48),
        0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewCogGeo, matBrass));
    slewRing.position.set(0, 0.025 * S, 0);
    turretYawPivot.add(slewRing);
    slewCogGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDeck, 0],
        [L.rDeck, L.deckH * 0.72],
        [L.rDeck * 0.94, L.deckH],
        [0, L.deckH]
    ], lodSeg(18, 12)));
    const deckMesh = markNamedPart(makeMesh('turret_deck_plate', deckGeo, matIron));
    deckMesh.position.set(0, 0.045 * S, 0);
    turretYawPivot.add(deckMesh);
    deckGeo.dispose();

    const cheekProfile = [
        [-0.22 * S, 0],
        [0.24 * S, 0],
        [0.16 * S, 0.34 * S],
        [-0.08 * S, 0.34 * S],
        [-0.22 * S, 0.16 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, 0.068 * S, 0.012 * S, {
        axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBrass));
        cheek.position.set(sgn * L.cheekHalfX, 0.095 * S, 0.02 * S);
        turretYawPivot.add(cheek);

        const capGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.038 * S, 0.044 * S], [0, 0.044 * S]], 10);
        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matIron);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekHalfX + 0.032 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cap);
        capGeo.dispose();
    }
    cheekGeo.dispose();

    // Rear steam accumulator boiler & counterweight
    const boilerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.24 * S], [0.11 * S, -0.24 * S], [0.155 * S, -0.18 * S],
        [0.165 * S, 0.18 * S], [0.11 * S, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(16, 10)));
    boilerGeo.rotateZ(Math.PI * 0.5);
    const boilerMesh = markNamedPart(makeMesh('turret_steam_accumulator', boilerGeo, matCopper));
    boilerMesh.position.set(0, 0.25 * S, -0.26 * S);
    turretYawPivot.add(boilerMesh);
    boilerGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(0.168 * S, 0.015 * S, 8, 18);
    bandGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const band = makeMesh(`turret_boiler_band_${sgn > 0 ? 'l' : 'r'}`, bandGeo, matBrass);
        band.position.set(sgn * 0.11 * S, 0.25 * S, -0.26 * S);
        turretYawPivot.add(band);
    }
    bandGeo.dispose();

    const rearSupport = makeMesh('turret_boiler_cradle', makeRoundedBox(0.32 * S, 0.16 * S, 0.18 * S, 0.02 * S, 1, 2.5), matIron);
    rearSupport.position.set(0, 0.14 * S, -0.26 * S);
    turretYawPivot.add(rearSupport);

    // Exhaust chimney stack on rear-left
    const chimneyGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.044 * S, 0.18 * S], [0.062 * S, 0.22 * S],
        [0.062 * S, 0.25 * S], [0.036 * S, 0.25 * S], [0, 0.23 * S]
    ], lodSeg(12, 8));
    const chimney = markNamedPart(makeMesh('turret_exhaust_stack', chimneyGeo, matIron));
    chimney.position.set(0.14 * S, 0.29 * S, L.chimneyLocalZ);
    turretYawPivot.add(chimney);
    chimneyGeo.dispose();

    // Asymmetric Right-Side Ammo Drum & Copper Feed Chute
    const ammoDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.095 * S], [L.rDrum * 0.92, -0.095 * S], [L.rDrum, -0.075 * S],
        [L.rDrum, 0.075 * S], [L.rDrum * 0.92, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(16, 10)));
    ammoDrumGeo.rotateZ(Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('turret_ammo_drum', ammoDrumGeo, matBrass));
    ammoDrum.position.set(-0.34 * S, 0.28 * S, -0.02 * S);
    turretYawPivot.add(ammoDrum);
    ammoDrumGeo.dispose();

    const drumStrap = makeMesh('turret_ammo_strap', makeRoundedBox(0.035 * S, L.rDrum * 2.08, 0.055 * S, 0.008 * S, 1, 2.5), matLeather);
    drumStrap.position.set(-0.34 * S, 0.28 * S, -0.02 * S);
    turretYawPivot.add(drumStrap);

    const feedChuteGeo = makeTaperedTube(
        [[-0.28 * S, 0.30 * S, -0.02 * S], [-0.21 * S, 0.33 * S, 0.02 * S], [-0.14 * S, 0.34 * S, 0.03 * S]],
        [0.044 * S, 0.042 * S, 0.040 * S], 8, 8, { profile: 'rect', aspect: 0.72 }
    );
    turretYawPivot.add(makeMesh('turret_ammo_chute', feedChuteGeo, matCopper));
    feedChuteGeo.dispose();

    // Asymmetric Left-Side Circular Pressure Gauge + Optical Sight + Spinning Governor Cog
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rGauge, -0.03 * S], [L.rGauge, 0.035 * S], [0, 0.035 * S]
    ], lodSeg(16, 10));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('turret_gauge_housing', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(0.30 * S, 0.24 * S, 0.12 * S);
    turretYawPivot.add(gaugeBody);
    gaugeBodyGeo.dispose();

    makeStrutBetween('turret_gauge_pipe', [0.19 * S, 0.22 * S, 0.08 * S], [0.29 * S, 0.24 * S, 0.11 * S], 0.022 * S, matCopper, { parent: turretYawPivot });

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.012 * S, 8, 18);
    const gaugeRim = makeMesh('turret_gauge_bezel', gaugeRimGeo, matCopper);
    gaugeRim.position.set(0.30 * S, 0.24 * S, 0.156 * S);
    turretYawPivot.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_turret_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF4DC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#2B2218';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2B2218';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.40, h * 0.5 + Math.sin(ang) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B2218';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.45);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('turret_gauge_face', gaugeBody, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    // Spinning brass governor cog on left flank (radial_x AO safe)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYawPivot, [0.275 * S, 0.25 * S, -0.14 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
        0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('turret_governor_cog', sideCogGeo, matBrassGearX)));
    sideCogGeo.dispose();
    const cogHubGeo = makeLatheProfile([[0, -0.028 * S], [0.042 * S, -0.028 * S], [0.042 * S, 0.028 * S], [0, 0.028 * S]], 10);
    cogHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('turret_governor_hub', cogHubGeo, matIron));
    cogHubGeo.dispose();

    // Top-right status lantern beacon (localized <= 10% emissive accent)
    const beaconBase = makeMesh('turret_beacon_collar', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.044 * S, 0.038 * S], [0, 0.038 * S]], 10), matBrass);
    beaconBase.position.set(-0.14 * S, 0.40 * S, -0.26 * S);
    const beaconDome = markNamedPart(makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false));
    beaconDome.position.set(-0.14 * S, 0.452 * S, -0.26 * S);
    turretYawPivot.add(beaconBase, beaconDome);

    // ---- 3. Barrel Pitch Assembly (barrel_pitch_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const receiverMesh = markNamedPart(makeMesh(
        'turret_breech_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.36 * S, 0.026 * S, 2, 2.5)),
        matIron
    ));
    receiverMesh.position.set(0, 0, 0.02 * S);
    barrelPitchPivot.add(receiverMesh);

    const breechCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0.068 * S, 0.062 * S], [0, 0.062 * S]], 12);
    breechCapGeo.rotateX(-Math.PI * 0.5);
    const breechCap = makeMesh('turret_breech_block', breechCapGeo, matBrass);
    breechCap.position.set(0, 0.01 * S, -0.155 * S);
    barrelPitchPivot.add(breechCap);
    breechCapGeo.dispose();

    // Brass optical rangefinder sight on top-left of receiver
    const sightTubeGeo = makeLatheProfile([
        [0, -0.11 * S], [0.034 * S, -0.11 * S], [0.028 * S, -0.04 * S],
        [0.028 * S, 0.06 * S], [0.042 * S, 0.09 * S], [0.042 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);
    sightTubeGeo.rotateX(Math.PI * 0.5);
    const sightTube = markNamedPart(makeMesh('turret_optic_scope', sightTubeGeo, matBrass));
    sightTube.position.set(0.11 * S, 0.165 * S, 0.04 * S);
    barrelPitchPivot.add(sightTube);
    sightTubeGeo.dispose();

    makeStrutBetween('turret_scope_mount', [0.11 * S, 0.09 * S, 0.04 * S], [0.11 * S, 0.15 * S, 0.04 * S], 0.018 * S, matIron, { parent: barrelPitchPivot });

    const lensMesh = makeMesh('turret_optic_lens', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlass, false);
    lensMesh.scale.set(1, 1, 0.45);
    lensMesh.position.set(0.11 * S, 0.165 * S, 0.16 * S);
    barrelPitchPivot.add(lensMesh);

    // Telescoping hydraulic elevation piston bridging turret_yaw_pivot -> barrel_pitch_pivot
    buildTelescopingPiston(
        'elev_piston',
        turretYawPivot, [0, L.pistonBaseY, L.pistonBaseZ],
        barrelPitchPivot, [0, L.pistonRodY, L.pistonRodZ],
        [0.032 * S, 0.018 * S],
        { cylinder: matIron, rod: matBrass },
        { embed: 0.012 * S, maxStrokeRatio: 1.65 }
    );

    if (hasGunShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.56 * S, 0.36 * S, 0.028 * S, 0.14 * S, 0.04 * S, { segX: 10, segY: 6 }));
        const shieldMesh = markNamedPart(makeMesh('turret_gun_shield', shieldGeo, matBrass));
        shieldMesh.position.set(0, 0.05 * S, 0.21 * S);
        barrelPitchPivot.add(shieldMesh);
        shieldGeo.dispose();

        const visorPanel = makeMesh(
            'turret_shield_visor_slit',
            makeRecessedPanel(0.18 * S, 0.075 * S, 0.032 * S, 0.016 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
            matIron
        );
        visorPanel.position.set(0.11 * S, 0.165 * S, 0.22 * S);
        barrelPitchPivot.add(visorPanel);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `turret_shield_brace_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.15 * S, 0.02 * S, 0.10 * S],
                [sgn * 0.22 * S, 0.05 * S, 0.20 * S],
                0.016 * S, matIron, { parent: barrelPitchPivot }
            );
        }
    }

    // ---- 4. Prismatic Recoil Barrel Assembly (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsets = twinBarrel ? [-L.barrelOffsetX, L.barrelOffsetX] : [0];
    const rB = L.rBarrel;
    const bLen = L.barrelLen;
    const barrelProfile = [
        [0, -0.06 * S],
        [rB * 1.24, -0.06 * S],
        [rB * 1.24, bLen * 0.22],
        [rB * 1.06, bLen * 0.26],
        [rB * 0.96, bLen * 0.86],
        [rB * 1.32, bLen * 0.90],
        [rB * 1.36, bLen * 1.02],
        [rB * 1.15, bLen * 1.06],
        [rB * 0.65, bLen * 1.06],
        [rB * 0.65, bLen * 0.96],
        [0, bLen * 0.94]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, lodSeg(16, 10)));
    barrelGeo.rotateX(Math.PI * 0.5);

    const jacketGeo = makeLatheProfile([
        [0, bLen * 0.28], [rB * 1.22, bLen * 0.28], [rB * 1.22, bLen * 0.62], [0, bLen * 0.62]
    ], lodSeg(14, 10));
    jacketGeo.rotateX(Math.PI * 0.5);

    const glowRingGeo = new THREE.TorusGeometry(rB * 1.04, rB * 0.16, 8, 16);

    for (const [idx, ox] of barrelOffsets.entries()) {
        const tag = twinBarrel ? (ox > 0 ? 'l' : 'r') : 'main';
        const barrelMesh = markNamedPart(makeMesh(`turret_brass_barrel_${tag}`, barrelGeo, matBrass));
        barrelMesh.position.set(ox, 0, 0);
        recoilPivot.add(barrelMesh);

        const jacketMesh = makeMesh(`turret_cooling_jacket_${tag}`, jacketGeo, matCopper);
        jacketMesh.position.set(ox, 0, 0);
        recoilPivot.add(jacketMesh);

        const heatRing = makeMesh(`turret_heat_coil_${tag}_${idx + 1}`, glowRingGeo, matGlow, false);
        heatRing.position.set(ox, 0, bLen * 0.74);
        recoilPivot.add(heatRing);
    }
    barrelGeo.dispose();
    jacketGeo.dispose();
    glowRingGeo.dispose();

    if (twinBarrel) {
        const clampBar = makeMesh('turret_twin_barrel_clamp', makeRoundedBox(L.barrelOffsetX * 2.5, rB * 2.3, 0.055 * S, 0.012 * S, 1, 2.5), matIron);
        clampBar.position.set(0, 0, bLen * 0.68);
        recoilPivot.add(clampBar);
    } else {
        const recoilCollar = makeMesh('turret_siege_recoil_collar', makeRoundedBox(rB * 2.6, rB * 2.6, 0.09 * S, 0.016 * S, 1, 2.5), matIron);
        recoilCollar.position.set(0, 0, bLen * 0.18);
        recoilPivot.add(recoilCollar);
    }

    // ---- 5. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleTipZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', turretYawPivot, [0.14 * S, L.chimneyLocalY, L.chimneyLocalZ], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(pedestalGroup, { name: 'col_turret_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_turret_housing', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrel', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}