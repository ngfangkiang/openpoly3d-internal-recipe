// Asset: rts_gun_turret | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism (turret_yaw -> barrel_pitch -> recoil_slide)
// Vinyl-Chibi Tactical Defense Turret with 360° Sweep Clearance, 1–3 Autocannons & Optional Asymmetric Sensor Pod

export const meta = {
    id: 'rts_gun_turret',
    name: 'RTS Gun Turret',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_yaw', 'barrel_pitch', 'recoil_slide', 'night_beacon'],
    sceneTags: ['rts', 'turret', 'defense', 'cannon', 'military', 'bunker', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_command', options: ['olive_command', 'steel_vanguard', 'desert_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSensorPod: { type: 'boolean', group: 'structure', default: true },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.95, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Twin Olive Sentinel',
            values: { colorway: 'olive_command', accentColor: '', barrelCount: 2, hasSensorPod: true, pedestalHeight: 1.55, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Light Pillbox',
            values: { colorway: 'desert_bastion', accentColor: '', barrelCount: 1, hasSensorPod: false, pedestalHeight: 1.25, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Tri-Barrel Bastion',
            values: { colorway: 'steel_vanguard', accentColor: '', barrelCount: 3, hasSensorPod: true, pedestalHeight: 1.95, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Vanguard',
            values: { colorway: 'steel_vanguard', accentColor: '#00E5FF', barrelCount: 2, hasSensorPod: true, pedestalHeight: 1.65, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Heavy Cannon',
            values: { colorway: 'desert_bastion', accentColor: '#FF9E2C', barrelCount: 1, hasSensorPod: true, pedestalHeight: 1.75, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_radar_array', 'rts_missile_silo', 'rts_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_command', 'steel_vanguard', 'desert_bastion'], 'olive_command');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 3, 2);
    const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
    const pedestalHeight = clamp(options.pedestalHeight, 1.25, 1.95, 1.55);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasSensorPod, pedestalHeight, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_command: { armor: '#4F6347', trim: '#394238', concrete: '#777E86', steel: '#B6C2CE', iron: '#343B44', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#E3B03B' },
        steel_vanguard: { armor: '#4C5E73', trim: '#323C4A', concrete: '#6F7782', steel: '#C2CDD8', iron: '#2E343E', brass: '#CFA052', glow: '#00E5FF', stripe: '#3B9EFF' },
        desert_bastion: { armor: '#B89B6E', trim: '#7A6447', concrete: '#8E8475', steel: '#B8C0C8', iron: '#3B3A38', brass: '#D49E44', glow: '#FF7A2F', stripe: '#D9533F' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_command;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const shaftH = pedestalHeight * S;
    const slewH = 0.20 * S;
    const yawY = plinthH + shaftH + slewH - 0.04 * S;

    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 1.48 * S,
        shaftW: 1.52 * S,
        shaftD: 1.52 * S,
        shaftH,
        shaftTaper: 0.86,
        slewH,
        rSlew: 0.72 * S,
        yawY,
        turretW: 1.42 * S,
        turretH: 0.82 * S,
        turretD: 1.56 * S,
        trunnionLocalY: 0.44 * S,
        trunnionLocalZ: 0.66 * S,
        recoilLocalZ: 0.24 * S,
        recoilStroke: 0.22 * S,
        barrelLen: (barrelCount === 1 ? 1.58 : barrelCount === 2 ? 1.44 : 1.36) * S,
        rBarrel: (barrelCount === 1 ? 0.125 : barrelCount === 2 ? 0.088 : 0.072) * S,
        muzzleLocalZ: ((barrelCount === 1 ? 1.58 : barrelCount === 2 ? 1.44 : 1.36) + 0.28) * S
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.03 });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.52,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.16, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matIron = makeMat('mat_turret_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matOptic = makeMat('mat_turret_optic', 'glass_clear', {
        color: '#7DD8F8', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_turret_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 30, 0);
            ctx2d.lineTo(i * 64 - 16, 48);
            ctx2d.lineTo(i * 64 - 46, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 68, w - 40, h - 88);
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.52, w - 64);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('DEFENSE UNIT 07', w * 0.5, h * 0.74, w - 64);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.14 });

    const matRoofEmblem = makeCanvasDecal('mat_turret_roof_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.72, h * 0.68);
        ctx2d.lineTo(w * 0.5, h * 0.56);
        ctx2d.lineTo(w * 0.28, h * 0.68);
        ctx2d.closePath();
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_command;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.concrete);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_iron) matByName.mat_turret_iron.color.set(p.iron);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.32);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
    });

    // ---- 1. Static Reinforced Octagonal Bunker Base (Strictly Below Turret Sweep) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.045 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('bunker_oct_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const collarGeo = makeBeveledExtrude(octPts.map(([x, z]) => [x * 0.82, z * 0.82]), 0.14 * S, 0.03 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 1 });
    const collarMesh = makeMesh('bunker_step_collar', collarGeo, matTrim);
    collarMesh.position.set(0, L.plinthH + 0.05 * S, 0);
    animGroup.add(collarMesh);

    const shaftBaseY = L.plinthH + 0.08 * S;
    const shaftMesh = markNamedPart(makeMesh(
        'bunker_armored_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.10 * S, 2, 2.45, L.shaftTaper)),
        matArmor
    ));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5 - 0.02 * S, 0);
    animGroup.add(shaftMesh);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.shaftH * 0.58, 0.44 * S, 0.04 * S, 2, 2.5, 0.72));
    const boltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 6);
    for (let c = 0; c < 4; c++) {
        const ang = c * Math.PI * 0.5 + Math.PI * 0.25;
        const bx = Math.sin(ang) * (L.shaftW * 0.54);
        const bz = Math.cos(ang) * (L.shaftD * 0.54);
        const but = makeMesh(`bunker_buttress_${c + 1}`, buttressGeo, matConcrete);
        but.position.set(bx, L.plinthH + L.shaftH * 0.28, bz);
        but.rotation.y = ang;
        animGroup.add(but);

        const anchor = makeMesh(`bunker_anchor_bolt_${c + 1}`, boltGeo, matBrass);
        anchor.position.set(Math.sin(ang) * (L.rPlinth * 0.84), L.plinthH - 0.01 * S, Math.cos(ang) * (L.rPlinth * 0.84));
        animGroup.add(anchor);
    }
    buttressGeo.dispose();

    const hatchMesh = markNamedPart(makeMesh(
        'bunker_service_hatch',
        makeRecessedPanel(0.68 * S, 0.74 * S, 0.18 * S, 0.07 * S, 0.08 * S, 0.018 * S),
        matTrim
    ));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.015 * S, [0, -0.08 * S, 0], animGroup);
    mountSurfaceDecal('bunker_hatch_badge', hatchMesh, matHatchDecal, [0.50 * S, 0.56 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const junctionBox = markNamedPart(makeMesh(
        'bunker_rear_junction',
        makeRecessedPanel(0.64 * S, 0.58 * S, 0.20 * S, 0.06 * S, 0.07 * S, 0.016 * S, { face: '-z' }),
        matIron
    ));
    mountOnBounds(junctionBox, shaftMesh, '-z', 0.015 * S, [0, -0.10 * S, 0], animGroup);

    for (const sx of [-1, 1]) {
        const cableGeo = makeTaperedTube([
            [sx * 0.18 * S, shaftBaseY + 0.36 * S, -(L.shaftD * 0.52 + 0.10 * S)],
            [sx * 0.22 * S, shaftBaseY + 0.18 * S, -(L.shaftD * 0.52 + 0.24 * S)],
            [sx * 0.24 * S, L.plinthH - 0.02 * S, -(L.shaftD * 0.52 + 0.22 * S)]
        ], [0.042 * S, 0.042 * S, 0.048 * S], 12, 8);
        animGroup.add(makeMesh(`bunker_power_cable_${sx > 0 ? 'l' : 'r'}`, cableGeo, matRubber));
        cableGeo.dispose();
    }

    // Low-profile asymmetric transformer unit on plinth (-X side, strictly below yaw sweep)
    const auxBox = markNamedPart(makeMesh('bunker_aux_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.52 * S, 0.04 * S, 2, 2.5)), matIron));
    auxBox.position.set(-(L.shaftW * 0.5 + 0.16 * S), L.plinthH + 0.21 * S, -0.06 * S);
    animGroup.add(auxBox);
    const auxFinGeo = makeRoundedBox(0.05 * S, 0.30 * S, 0.40 * S, 0.012 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`bunker_aux_fin_${f + 1}`, auxFinGeo, matBrass);
        fin.position.set(-(L.shaftW * 0.5 + 0.33 * S), L.plinthH + 0.22 * S, -0.18 * S + f * 0.12 * S);
        animGroup.add(fin);
    }
    auxFinGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.06, L.slewH * 0.35],
        [L.rSlew * 0.96, L.slewH * 0.42], [L.rSlew * 0.96, L.slewH * 0.72],
        [L.rSlew * 1.02, L.slewH * 0.80], [L.rSlew * 1.02, L.slewH], [0, L.slewH]
    ], 24);
    const slewRing = markNamedPart(makeMesh('bunker_slew_ring', slewRingGeo, matIron));
    slewRing.position.set(0, shaftBaseY + L.shaftH - 0.06 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    // ---- 2. Rotary Turret Head (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew * 0.94, -0.02 * S], [L.rSlew * 0.98, 0.10 * S],
        [L.rSlew * 0.90, 0.16 * S], [0, 0.16 * S]
    ], 20);
    turretYawPivot.add(makeMesh('turret_turn_deck', deckGeo, matTrim));
    deckGeo.dispose();

    const hullMesh = markNamedPart(makeMesh(
        'turret_main_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.11 * S, 2, 2.4, 0.86)),
        matArmor
    ));
    hullMesh.position.set(0, L.turretH * 0.5 + 0.08 * S, -0.06 * S);
    turretYawPivot.add(hullMesh);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.62 * S, 1.18 * S, 0.05 * S, 2, 2.5, 0.88));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_cheek_armor_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
        cheek.position.set(sgn * (L.turretW * 0.5 + 0.04 * S), 0.46 * S, -0.04 * S);
        cheek.rotation.z = -sgn * 0.12;
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Twin U-shaped trunnion cheeks carrying the gun mantlet clear of the hull
    const trunnionCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.46 * S, 0.44 * S, 0.035 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tc = makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, trunnionCheekGeo, matIron);
        tc.position.set(sgn * 0.42 * S, L.trunnionLocalY, L.trunnionLocalZ - 0.06 * S);
        turretYawPivot.add(tc);
    }
    trunnionCheekGeo.dispose();

    // Rear bustle counterweight, cooling fins, ammo drum & grab handles (Back-3/4 polish)
    const bustleMesh = markNamedPart(makeMesh(
        'turret_rear_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.54 * S, 0.48 * S, 0.06 * S, 2, 2.5)),
        matTrim
    ));
    bustleMesh.position.set(0, 0.48 * S, -(L.turretD * 0.5 + 0.14 * S));
    turretYawPivot.add(bustleMesh);

    const rearFinGeo = makeRoundedBox(0.86 * S, 0.042 * S, 0.10 * S, 0.012 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`turret_rear_fin_${f + 1}`, rearFinGeo, matIron);
        fin.position.set(0, 0.32 * S + f * 0.105 * S, -(L.turretD * 0.5 + 0.37 * S));
        turretYawPivot.add(fin);
    }
    rearFinGeo.dispose();

    const ammoDrumGeo = makeLatheProfile([
        [0, -0.22 * S], [0.22 * S, -0.22 * S], [0.24 * S, -0.18 * S],
        [0.24 * S, 0.18 * S], [0.22 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    ammoDrumGeo.rotateZ(Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('turret_ammo_drum', ammoDrumGeo, matTrim));
    ammoDrum.position.set(-(L.turretW * 0.5 + 0.12 * S), 0.46 * S, -0.28 * S);
    turretYawPivot.add(ammoDrum);
    ammoDrumGeo.dispose();

    for (const sgn of [-1, 1]) {
        const handleGeo = makeTaperedTube([
            [sgn * 0.34 * S, 0.88 * S, -0.46 * S],
            [sgn * 0.34 * S, 0.98 * S, -0.46 * S],
            [sgn * 0.34 * S, 0.98 * S, -0.74 * S],
            [sgn * 0.34 * S, 0.88 * S, -0.74 * S]
        ], 0.022 * S, 10, 6);
        turretYawPivot.add(makeMesh(`turret_grab_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
        handleGeo.dispose();
    }

    // Top commander cupola hatch + circular tactical emblem (Top-down polish)
    const cupolaGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.08 * S], [0.30 * S, 0.12 * S], [0, 0.12 * S]
    ], 18);
    const cupola = markNamedPart(makeMesh('turret_top_cupola', cupolaGeo, matTrim));
    cupola.position.set(0, L.turretH + 0.06 * S, -0.12 * S);
    turretYawPivot.add(cupola);
    cupolaGeo.dispose();
    mountSurfaceDecal('turret_roof_emblem', cupola, matRoofEmblem, [0.52 * S, 0.52 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // Localized status beacon on rear-right roof corner
    const beaconBase = makeMesh('turret_beacon_base', makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.05 * S], [0.065 * S, 0.075 * S], [0, 0.075 * S]], 10), matIron);
    beaconBase.position.set(-0.44 * S, L.turretH + 0.07 * S, -0.52 * S);
    const beaconDome = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.44 * S, L.turretH + 0.16 * S, -0.52 * S);
    turretYawPivot.add(beaconBase, beaconDome);

    // Optional asymmetric armored sensor/targeting pod on left cheek (+X, rotates with turret)
    if (hasSensorPod) {
        const podArm = makeStrutBetween(
            'turret_sensor_arm',
            [L.turretW * 0.46, 0.62 * S, 0.06 * S],
            [L.turretW * 0.5 + 0.24 * S, 0.72 * S, 0.08 * S],
            0.06 * S, matIron, { parent: turretYawPivot, embed: 0.03 * S }
        );
        podArm.castShadow = true;

        const podBody = markNamedPart(makeMesh(
            'turret_sensor_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.44 * S, 0.05 * S, 2, 2.45)),
            matArmor
        ));
        podBody.position.set(L.turretW * 0.5 + 0.28 * S, 0.76 * S, 0.10 * S);
        turretYawPivot.add(podBody);

        const lensRimGeo = makeLatheProfile([
            [0.08 * S, 0], [0.125 * S, 0], [0.125 * S, 0.07 * S], [0.095 * S, 0.09 * S], [0.08 * S, 0.07 * S]
        ], 14);
        lensRimGeo.rotateX(Math.PI * 0.5);
        const lensRim = makeMesh('turret_sensor_bezel', lensRimGeo, matBrass);
        lensRim.position.set(L.turretW * 0.5 + 0.28 * S, 0.76 * S, 0.30 * S);
        turretYawPivot.add(lensRim);
        lensRimGeo.dispose();

        const lensCore = makeMesh('turret_sensor_core', new THREE.SphereGeometry(0.072 * S, 10, 8), matGlow, false);
        lensCore.position.set(L.turretW * 0.5 + 0.28 * S, 0.76 * S, 0.31 * S);
        const lensGlass = makeMesh('turret_sensor_glass', new THREE.SphereGeometry(0.095 * S, 12, 10), matOptic, false);
        lensGlass.scale.set(1, 1, 0.52);
        lensGlass.position.set(L.turretW * 0.5 + 0.28 * S, 0.76 * S, 0.35 * S);
        turretYawPivot.add(lensCore, lensGlass);

        const whipGeo = makeTaperedTube([
            [L.turretW * 0.5 + 0.32 * S, 0.90 * S, -0.02 * S],
            [L.turretW * 0.5 + 0.35 * S, 1.32 * S, -0.08 * S],
            [L.turretW * 0.5 + 0.38 * S, 1.72 * S, -0.16 * S]
        ], [0.022 * S, 0.014 * S, 0.008 * S], 10, 6);
        turretYawPivot.add(makeMesh('turret_comms_antenna', whipGeo, matIron));
        whipGeo.dispose();
    }

    // ---- 3. Elevating Mantlet (barrel_pitch_pivot) & Recoil Slide (recoil_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const mantletMesh = markNamedPart(makeMesh(
        'turret_gun_mantlet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 0.42 * S, 0.06 * S, 2, 2.45)),
        matTrim
    ));
    mantletMesh.position.set(0, 0, 0.06 * S);
    barrelPitchPivot.add(mantletMesh);

    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.08 * S, 0.09 * S], [0, 0.09 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * 0.48 * S, 0, -0.06 * S);
        barrelPitchPivot.add(cap);
    }
    trunnionCapGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsets = barrelCount === 1
        ? [[0, 0]]
        : barrelCount === 2
            ? [[-0.17 * S, 0], [0.17 * S, 0]]
            : [0, 1, 2].map((b) => {
                const a = Math.PI * 0.5 + (b * Math.PI * 2) / 3;
                return [Math.cos(a) * 0.145 * S, Math.sin(a) * 0.145 * S];
            });

    const barrelGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rBarrel * 1.42, -0.14 * S], [L.rBarrel * 1.42, 0.24 * S],
        [L.rBarrel * 1.18, 0.28 * S], [L.rBarrel * 1.05, L.barrelLen * 0.62],
        [L.rBarrel * 0.92, L.barrelLen * 0.66], [L.rBarrel * 0.90, L.barrelLen],
        [L.rBarrel * 1.32, L.barrelLen + 0.04 * S], [L.rBarrel * 1.32, L.barrelLen + 0.22 * S],
        [L.rBarrel * 1.08, L.barrelLen + 0.26 * S], [0, L.barrelLen + 0.26 * S]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const bootGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rBarrel * 1.62, -0.06 * S], [L.rBarrel * 1.56, 0.12 * S], [0, 0.12 * S]
    ], 12);
    bootGeo.rotateX(Math.PI * 0.5);

    const glowRingGeo = new THREE.TorusGeometry(L.rBarrel * 1.16, 0.018 * S, 6, 14);

    for (const [idx, [ox, oy]] of barrelOffsets.entries()) {
        const bMesh = markNamedPart(makeMesh(`turret_barrel_${idx + 1}`, barrelGeo, matSteel));
        bMesh.position.set(ox, oy, 0);
        recoilPivot.add(bMesh);

        const boot = makeMesh(`turret_recoil_boot_${idx + 1}`, bootGeo, matRubber);
        boot.position.set(ox, oy, -0.02 * S);
        recoilPivot.add(boot);

        const ventRing = makeMesh(`turret_barrel_heat_ring_${idx + 1}`, glowRingGeo, matGlow, false);
        ventRing.position.set(ox, oy, L.barrelLen * 0.64);
        recoilPivot.add(ventRing);
    }
    barrelGeo.dispose();
    bootGeo.dispose();
    glowRingGeo.dispose();

    if (barrelCount >= 2) {
        const clampW = barrelCount === 2 ? 0.52 * S : 0.44 * S;
        const clampH = barrelCount === 2 ? 0.20 * S : 0.42 * S;
        const barrelClamp = makeMesh('turret_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, 0.16 * S, 0.03 * S, 2, 2.5)), matIron);
        barrelClamp.position.set(0, 0, L.barrelLen * 0.46);
        recoilPivot.add(barrelClamp);
    }

    boltGeo.dispose();

    // ---- 4. Sockets & Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYawPivot, [0, L.turretH + 0.19 * S, -0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [0, shaftBaseY + 0.36 * S, -(L.shaftD * 0.5 + 0.18 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, shaftMesh, slewRing], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hullMesh, { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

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