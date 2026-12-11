// Asset: rts_gun_turret | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS defense gun turret with 360-deg yaw, pitch elevation, prismatic recoil & spinning radar.
// Rig: rotary_mechanism | Archetype: nature_structure | Scale: ~2.6m height, ~3.0m footprint.

export const meta = {
    id: 'rts_gun_turret',
    name: 'RTS Twin Autocannon Gun Turret',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_weapon', 'recoil_action'],
    sceneTags: ['turret', 'rts', 'gun_turret', 'defense', 'autocannon', 'bunker', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_olive', options: ['vanguard_olive', 'desert_sand', 'arctic_slate', 'crimson_dominion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'select', group: 'structure', default: 'twin', options: ['single', 'twin', 'quad'] },
        hasRadarAndShield: { type: 'boolean', group: 'structure', default: true },
        barrelLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.1, max: 1.8, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Twin Autocannon',
            values: { colorway: 'vanguard_olive', accentColor: '', barrelCount: 'twin', hasRadarAndShield: true, barrelLength: 1.45, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Desert Sentinel',
            values: { colorway: 'desert_sand', accentColor: '', barrelCount: 'single', hasRadarAndShield: false, barrelLength: 1.1, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dominion Quad Flak',
            values: { colorway: 'crimson_dominion', accentColor: '', barrelCount: 'quad', hasRadarAndShield: true, barrelLength: 1.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arctic Night Watch',
            values: { colorway: 'arctic_slate', accentColor: '#00E5FF', barrelCount: 'twin', hasRadarAndShield: true, barrelLength: 1.55, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Quad AA',
            values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', barrelCount: 'quad', hasRadarAndShield: false, barrelLength: 1.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_bunker', 'rts_radar_uplink', 'rts_power_generator', 'rts_sandbag_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_olive', 'desert_sand', 'arctic_slate', 'crimson_dominion'], 'vanguard_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = pick(options.barrelCount, ['single', 'twin', 'quad'], 'twin');
    const hasRadarAndShield = options.hasRadarAndShield !== undefined ? Boolean(options.hasRadarAndShield) : true;
    const barrelLengthRaw = clamp(options.barrelLength, 1.1, 1.8, 1.45);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasRadarAndShield, barrelLength: barrelLengthRaw, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_olive: { armor: '#4C6444', trim: '#70786A', stone: '#6E7580', iron: '#343B44', steel: '#A8B6C4', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#E8B838' },
        desert_sand: { armor: '#B89B6E', trim: '#8A7354', stone: '#8C8174', iron: '#3A3A3E', steel: '#B4BCC4', brass: '#D4A24C', glow: '#00E5FF', stripe: '#D97B29' },
        arctic_slate: { armor: '#B8C6D4', trim: '#5B6C7E', stone: '#788492', iron: '#2F3842', steel: '#CCD6E0', brass: '#C8A658', glow: '#00E5FF', stripe: '#2F6FD6' },
        crimson_dominion: { armor: '#8E323C', trim: '#4A4E58', stone: '#5F6670', iron: '#2B3038', steel: '#A8B2BC', brass: '#D4A24C', glow: '#FF3B6B', stripe: '#E04848' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH: 0.24 * S,
        rBaseRing: 1.22 * S,
        baseRingH: 0.14 * S,
        shaftW: 1.56 * S,
        shaftH: 0.86 * S,
        shaftD: 1.56 * S,
        shaftTaper: 0.84,
        rSlew: 0.68 * S,
        slewH: 0.14 * S,
        yawY: (0.24 + 0.12 + 0.84 + 0.13) * S,
        turretW: 1.26 * S,
        turretH: 0.68 * S,
        turretD: 1.38 * S,
        cheekX: 0.54 * S,
        pitchLocalY: 0.44 * S,
        pitchLocalZ: 0.42 * S,
        recoilLocalZ: 0.22 * S,
        recoilStroke: 0.20 * S,
        barrelLen: barrelLengthRaw * S,
        rBarrel: (barrelCount === 'single' ? 0.105 : barrelCount === 'twin' ? 0.082 : 0.066) * S,
        rMuzzle: (barrelCount === 'single' ? 0.135 : barrelCount === 'twin' ? 0.105 : 0.084) * S,
        rRadar: 0.34 * S,
        rLens: 0.095 * S
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.34,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.10
    });
    const matIron = makeMat('mat_turret_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRadarSpin = makeMat('mat_turret_radar_spin', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.stone);
        if (matByName.mat_turret_iron) matByName.mat_turret_iron.color.set(p.iron);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_radar_spin) matByName.mat_turret_radar_spin.color.set(p.steel);
        if (matByName.mat_turret_beacon) {
            matByName.mat_turret_beacon.color.set(g);
            setDayEmissive(matByName.mat_turret_beacon, g, 0.28);
            setNightEmissive(matByName.mat_turret_beacon, g, 1.55);
        }
    });

    // --- 1. Static Octagonal Reinforced Bunker Pedestal ---
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.03 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const plinth = markNamedPart(makeMesh('turret_concrete_plinth', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const baseRingGeo = makeLatheProfile([
        [0, 0], [L.rBaseRing, 0], [L.rBaseRing, L.baseRingH * 0.65],
        [L.rBaseRing * 0.94, L.baseRingH], [0, L.baseRingH]
    ], 16);
    const baseRing = markNamedPart(makeMesh('turret_base_collar', baseRingGeo, matIron));
    baseRing.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(baseRing);
    baseRingGeo.dispose();

    const shaftBotY = L.plinthH + L.baseRingH - 0.03 * S;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.08 * S, 2, 2.45, L.shaftTaper));
    const shaftMesh = markNamedPart(makeMesh('turret_bunker_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const buttressPts = [
        [0, 0], [0.46 * S, 0], [0.44 * S, 0.14 * S], [0.16 * S, 0.72 * S], [0, 0.76 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.24 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const br = makeMesh(`bunker_buttress_${i + 1}`, buttressGeo, matTrim);
        br.position.set(Math.cos(ang) * 0.74 * S, L.plinthH - 0.015 * S, Math.sin(ang) * 0.74 * S);
        br.rotation.y = -ang;
        animGroup.add(br);
    }
    buttressGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 6);
    for (let i = 0; i < 8; i++) {
        const a = i * (Math.PI / 4);
        const bolt = makeMesh(`plinth_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.cos(a) * 1.24 * S, L.plinthH - 0.008 * S, Math.sin(a) * 1.24 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Front recessed maintenance hatch (strictly proud of tapered shaft) + tactical decal
    const hatchGeo = makeRecessedPanel(0.68 * S, 0.52 * S, 0.14 * S, 0.065 * S, 0.06 * S, 0.015 * S);
    const hatchMesh = markNamedPart(makeMesh('bunker_front_hatch', hatchGeo, matIron));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.02 * S, [0, -0.06 * S, 0], animGroup);
    hatchGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_turret_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222831';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -4; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 30, 0);
            ctx2d.lineTo(i * 64 - 26, 86);
            ctx2d.lineTo(i * 64 - 56, 86);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 108, w - 40, h - 128);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-4', w * 0.5, h * 0.55, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('AUTO-DEF', w * 0.5, h * 0.80, w - 72);
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('bunker_hatch_plate', hatchMesh, matHazardDecal, [0.50 * S, 0.36 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear power pack & louvers (strictly below yawY - 0.14*S for zero sweep clip)
    const rearBox = makeMesh('bunker_rear_powerbox', makeRoundedBox(0.72 * S, 0.46 * S, 0.22 * S, 0.03 * S, 2, 2.5), matIron);
    rearBox.position.set(0, shaftBotY + 0.30 * S, -(L.shaftD * 0.5 - 0.02 * S));
    animGroup.add(rearBox);
    const finGeo = makeRoundedBox(0.56 * S, 0.036 * S, 0.06 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`bunker_rear_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, shaftBotY + 0.18 * S + f * 0.11 * S, -(L.shaftD * 0.5 + 0.10 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Asymmetric low-profile side transformer box + armored power conduit (+X base, well below yawY)
    const sideTrans = markNamedPart(makeMesh('bunker_side_transformer', makeRoundedBox(0.32 * S, 0.44 * S, 0.50 * S, 0.035 * S, 2, 2.5), matTrim));
    sideTrans.position.set(0.88 * S, L.plinthH + 0.21 * S, -0.10 * S);
    animGroup.add(sideTrans);
    const portFlangeGeo = makeLatheProfile([[0.05 * S, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0.08 * S, 0.04 * S], [0.08 * S, 0.12 * S], [0.05 * S, 0.12 * S]], 12);
    const sidePort = makeMesh('bunker_power_flange', portFlangeGeo, matIron);
    sidePort.rotation.z = -Math.PI * 0.5;
    sidePort.position.set(1.02 * S, L.plinthH + 0.22 * S, -0.10 * S);
    animGroup.add(sidePort);
    portFlangeGeo.dispose();
    const conduitGeo = makeTaperedTube([
        [0.88 * S, L.plinthH + 0.41 * S, -0.10 * S],
        [0.86 * S, L.plinthH + 0.56 * S, -0.10 * S],
        [0.64 * S, L.plinthH + 0.58 * S, -0.10 * S]
    ], 0.042 * S, 12, 8);
    animGroup.add(makeMesh('bunker_power_conduit', conduitGeo, matIron));
    conduitGeo.dispose();

    // Slew bearing ring
    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.04, 0], [L.rSlew * 1.04, L.slewH * 0.42],
        [L.rSlew * 0.94, L.slewH * 0.50], [L.rSlew * 0.94, L.slewH], [0, L.slewH]
    ], 20);
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewGeo, matIron));
    slewRing.position.set(0, shaftBotY + L.shaftH - 0.02 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // --- 2. Rotating Turret Yaw Assembly ---
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckPlate = makeMesh('turret_deck_plate', makeLatheProfile([[0, -0.02 * S], [L.rSlew * 0.92, -0.02 * S], [L.rSlew * 0.96, 0.08 * S], [0, 0.08 * S]], 18), matIron);
    turretYaw.add(deckPlate);

    const headHullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD * 0.78, 0.08 * S, 2, 2.4, 0.88));
    const headHull = markNamedPart(makeMesh('turret_main_hull', headHullGeo, matArmor));
    headHull.position.set(0, 0.06 * S + L.turretH * 0.5, -0.10 * S);
    turretYaw.add(headHull);
    headHullGeo.dispose();

    // Rear counterweight bustle with cooling vents (back_34 focal detail)
    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.84, L.turretH * 0.74, 0.48 * S, 0.06 * S, 2, 2.45));
    const bustle = markNamedPart(makeMesh('turret_rear_bustle', bustleGeo, matTrim));
    bustle.position.set(0, 0.14 * S + L.turretH * 0.37, -0.72 * S);
    turretYaw.add(bustle);
    bustleGeo.dispose();

    const ventGeo = makeRoundedBox(0.32 * S, 0.045 * S, 0.06 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (let v = 0; v < 2; v++) {
            const vent = makeMesh(`bustle_vent_${sx > 0 ? 'l' : 'r'}_${v + 1}`, ventGeo, matIron);
            vent.position.set(sx * 0.24 * S, 0.30 * S + v * 0.12 * S, -0.96 * S);
            turretYaw.add(vent);
        }
    }
    ventGeo.dispose();

    // Twin U-cradle trunnion cheeks supporting barrel_pitch_pivot
    const cheekPts = [
        [-0.20 * S, 0], [0.58 * S, 0], [0.64 * S, 0.34 * S], [0.46 * S, 0.62 * S], [-0.14 * S, 0.62 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.14 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
        cheek.position.set(sgn * L.cheekX, 0.06 * S, 0);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    // Asymmetric Right (-X) Ammo Drum + Brass Feed Chute
    const ammoBox = markNamedPart(makeMesh('turret_ammo_hopper', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.56 * S, 0.04 * S, 2, 2.45)), matTrim));
    ammoBox.position.set(-(L.turretW * 0.5 + 0.15 * S), 0.36 * S, -0.06 * S);
    turretYaw.add(ammoBox);
    const chuteGeo = makeTaperedTube([
        [-(L.turretW * 0.5 + 0.04 * S), 0.44 * S, 0.12 * S],
        [-(L.turretW * 0.5 - 0.04 * S), 0.44 * S, 0.26 * S],
        [-0.36 * S, 0.44 * S, 0.34 * S]
    ], 0.055 * S, 10, 8, { profile: 'strap', aspect: 0.55 });
    turretYaw.add(makeMesh('turret_ammo_chute', chuteGeo, matBrass));
    chuteGeo.dispose();

    // Asymmetric Left (+X) Optical Targeting Pod + Glowing Sensor Lens + Whip Antenna
    const opticPod = markNamedPart(makeMesh('turret_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, 0.46 * S, 0.04 * S, 2, 2.45)), matIron));
    opticPod.position.set(L.turretW * 0.5 + 0.11 * S, 0.44 * S, 0.06 * S);
    turretYaw.add(opticPod);
    const lensBezelGeo = makeLatheProfile([[0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, 0.06 * S], [L.rLens * 0.92, 0.08 * S], [0, 0.08 * S]], 14);
    lensBezelGeo.rotateX(Math.PI * 0.5);
    const lensBezel = makeMesh('turret_optic_bezel', lensBezelGeo, matSteel);
    lensBezel.position.set(L.turretW * 0.5 + 0.11 * S, 0.44 * S, 0.26 * S);
    turretYaw.add(lensBezel);
    lensBezelGeo.dispose();
    const lensCore = makeMesh('turret_optic_core', new THREE.SphereGeometry(L.rLens * 0.72, 12, 8), matGlow, false);
    lensCore.scale.set(1, 1, 0.45);
    lensCore.position.set(L.turretW * 0.5 + 0.11 * S, 0.44 * S, 0.32 * S);
    turretYaw.add(lensCore);
    const lensGlass = makeMesh('turret_optic_glass', new THREE.SphereGeometry(L.rLens * 0.92, 12, 8), matGlass, false);
    lensGlass.scale.set(1, 1, 0.48);
    lensGlass.position.set(L.turretW * 0.5 + 0.11 * S, 0.44 * S, 0.335 * S);
    turretYaw.add(lensGlass);

    const antBase = makeMesh('turret_antenna_base', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.045 * S, 0.08 * S], [0, 0.08 * S]], 10), matIron);
    antBase.position.set(0.38 * S, 0.62 * S, -0.74 * S);
    turretYaw.add(antBase);
    makeStrutBetween('turret_whip_antenna', [0.38 * S, 0.68 * S, -0.74 * S], [0.42 * S, 1.46 * S, -0.82 * S], [0.018 * S, 0.008 * S], matSteel, { parent: turretYaw, embed: 0.02 * S });

    // Top cupola hatch + status beacon (top_down & night focal detail)
    const cupolaGeo = makeLatheProfile([[0, 0], [0.34 * S, 0], [0.32 * S, 0.10 * S], [0.24 * S, 0.13 * S], [0, 0.13 * S]], 16);
    const cupola = markNamedPart(makeMesh('turret_top_cupola', cupolaGeo, matArmor));
    cupola.position.set(-0.14 * S, 0.72 * S, -0.14 * S);
    turretYaw.add(cupola);
    cupolaGeo.dispose();
    makeStrutBetween('turret_cupola_handle', [-0.26 * S, 0.85 * S, -0.14 * S], [-0.02 * S, 0.85 * S, -0.14 * S], 0.018 * S, matSteel, { parent: turretYaw, embed: 0.01 * S });

    const beaconBase = makeMesh('turret_beacon_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.06 * S, 0.06 * S], [0, 0.06 * S]], 10), matIron);
    beaconBase.position.set(-0.34 * S, 0.62 * S, -0.76 * S);
    const beaconDome = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.34 * S, 0.69 * S, -0.76 * S);
    turretYaw.add(beaconBase, beaconDome);

    // Optional Armored Gun Shield Wings + Spinning Tactical Radar Bar
    if (hasRadarAndShield) {
        const shieldPts = [[0, 0], [0.34 * S, 0.04 * S], [0.30 * S, 0.56 * S], [0.04 * S, 0.62 * S], [-0.04 * S, 0.14 * S]];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.08 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2 }));
        for (const sgn of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`turret_gun_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            wing.position.set(sgn * (L.cheekX + 0.04 * S), 0.14 * S, 0.52 * S);
            wing.rotation.y = sgn * 0.28;
            if (sgn < 0) wing.rotation.y = Math.PI - 0.28;
            turretYaw.add(wing);
        }
        shieldGeo.dispose();

        const radarPedestal = makeMesh('turret_radar_mast', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.24 * S], [0, 0.24 * S]], 12), matIron);
        radarPedestal.position.set(0.24 * S, 0.72 * S, -0.32 * S);
        turretYaw.add(radarPedestal);

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0.24 * S, 0.96 * S, -0.32 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const radarBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRadar * 2.1, 0.12 * S, 0.10 * S, 0.025 * S, 2, 2.5));
        radarPivot.add(markNamedPart(makeMesh('turret_radar_scanner', radarBarGeo, matRadarSpin)));
        radarBarGeo.dispose();
        const radarFinGeo = makeRoundedBox(0.08 * S, 0.20 * S, 0.14 * S, 0.018 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tip = makeMesh(`turret_radar_cap_${sgn > 0 ? 'l' : 'r'}`, radarFinGeo, matBrass);
            tip.position.set(sgn * L.rRadar * 1.02, 0.02 * S, 0);
            radarPivot.add(tip);
        }
        radarFinGeo.dispose();
    }

    // --- 3. Barrel Pitch & Prismatic Recoil Assembly ---
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.pitchLocalY, L.pitchLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const mantletGeo = makeLatheProfile([
        [0, -0.46 * S], [0.22 * S, -0.46 * S], [0.24 * S, -0.38 * S],
        [0.24 * S, 0.38 * S], [0.22 * S, 0.46 * S], [0, 0.46 * S]
    ], 16);
    mantletGeo.rotateZ(-Math.PI * 0.5);
    barrelPitch.add(markNamedPart(makeMesh('turret_mantlet_drum', mantletGeo, matIron)));
    mantletGeo.dispose();

    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.38 * S, 0.52 * S, 0.045 * S, 2, 2.45));
    const receiver = markNamedPart(makeMesh('turret_breech_receiver', receiverGeo, matArmor));
    receiver.position.set(0, 0, 0.12 * S);
    barrelPitch.add(receiver);
    receiverGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsets = barrelCount === 'single'
        ? [[0, 0]]
        : barrelCount === 'twin'
            ? [[-0.17 * S, 0], [0.17 * S, 0]]
            : [[-0.16 * S, 0.10 * S], [0.16 * S, 0.10 * S], [-0.16 * S, -0.10 * S], [0.16 * S, -0.10 * S]];

    const jacketLen = L.barrelLen * 0.42;
    const barrelGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rBarrel * 1.42, -0.06 * S], [L.rBarrel * 1.42, jacketLen],
        [L.rBarrel * 1.08, jacketLen + 0.04 * S], [L.rBarrel * 0.92, L.barrelLen - 0.16 * S],
        [L.rBarrel * 0.92, L.barrelLen], [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const muzzleGeo = makeLatheProfile([
        [0, 0], [L.rMuzzle, 0], [L.rMuzzle, 0.06 * S], [L.rMuzzle * 0.84, 0.07 * S],
        [L.rMuzzle * 0.84, 0.12 * S], [L.rMuzzle, 0.13 * S], [L.rMuzzle, 0.22 * S], [0, 0.22 * S]
    ], 12);
    muzzleGeo.rotateX(Math.PI * 0.5);

    const collarGeo = makeLatheProfile([[0, 0], [L.rBarrel * 1.56, 0], [L.rBarrel * 1.56, 0.07 * S], [0, 0.07 * S]], 12);
    collarGeo.rotateX(Math.PI * 0.5);

    for (const [idx, [bx, by]] of barrelOffsets.entries()) {
        const bMesh = markNamedPart(makeMesh(`turret_barrel_${idx + 1}`, barrelGeo, matSteel));
        bMesh.position.set(bx, by, 0);
        const cMesh = makeMesh(`turret_barrel_collar_${idx + 1}`, collarGeo, matBrass);
        cMesh.position.set(bx, by, jacketLen - 0.05 * S);
        const mMesh = makeMesh(`turret_muzzle_brake_${idx + 1}`, muzzleGeo, matIron);
        mMesh.position.set(bx, by, L.barrelLen - 0.04 * S);
        recoilPivot.add(bMesh, cMesh, mMesh);
    }
    barrelGeo.dispose();
    muzzleGeo.dispose();
    collarGeo.dispose();

    // Barrel clamp + under-barrel hydraulic recoil damper
    if (barrelOffsets.length > 1) {
        const clampW = 0.52 * S;
        const clampH = barrelCount === 'quad' ? 0.36 * S : 0.20 * S;
        const clampMesh = makeMesh('turret_barrel_clamp', makeRoundedBox(clampW, clampH, 0.12 * S, 0.025 * S, 2, 2.5), matIron);
        clampMesh.position.set(0, 0, L.barrelLen * 0.62);
        recoilPivot.add(clampMesh);
    }
    const damperY = barrelCount === 'quad' ? -0.22 * S : -0.14 * S;
    const damperGeo = makeLatheProfile([[0, -0.04 * S], [0.052 * S, -0.04 * S], [0.052 * S, L.barrelLen * 0.46], [0, L.barrelLen * 0.46]], 10);
    damperGeo.rotateX(Math.PI * 0.5);
    const damper = makeMesh('turret_recoil_damper', damperGeo, matBrass);
    damper.position.set(0, damperY, 0);
    recoilPivot.add(damper);
    damperGeo.dispose();

    // --- 4. Standard Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.18 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYaw, [-0.14 * S, 0.86 * S, -0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [1.14 * S, L.plinthH + 0.22 * S, -0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, baseRing, shaftMesh], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headHull, bustle], { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrels', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}