// Asset: rts_anti_air_gun | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS rotary anti-air gun emplacement with twin/quad elevating autocannons, recoil slide, and tracking radar.
// Articulated rotary_mechanism rig: turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + rotor_pivot radar.

export const meta = {
    id: 'rts_anti_air_gun',
    name: 'RTS Anti-Air Gun',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'elevating_barrels', 'recoil_action', 'radar_sweep', 'night_beacons'],
    sceneTags: ['rts', 'anti_air', 'turret', 'flak', 'gun', 'defense', 'military', 'radar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_command', options: ['olive_command', 'desert_shield', 'arctic_aegis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelMode: { type: 'select', group: 'structure', default: 'quad', options: ['twin', 'quad'] },
        hasRadarDish: { type: 'boolean', group: 'structure', default: true },
        pitchAngleDeg: { type: 'number', group: 'proportion', default: 32, min: 10, max: 65, step: 5 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quad Flak Command', values: { colorway: 'olive_command', accentColor: '', barrelMode: 'quad', hasRadarDish: true, pitchAngleDeg: 32, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Twin AA Post', values: { colorway: 'desert_shield', accentColor: '', barrelMode: 'twin', hasRadarDish: false, pitchAngleDeg: 20, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Arctic Battery', values: { colorway: 'arctic_aegis', accentColor: '', barrelMode: 'quad', hasRadarDish: true, pitchAngleDeg: 55, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Sky Watch', values: { colorway: 'olive_command', accentColor: '#00E5FF', barrelMode: 'quad', hasRadarDish: true, pitchAngleDeg: 40, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Radar Twin', values: { colorway: 'desert_shield', accentColor: '#FF9E2C', barrelMode: 'twin', hasRadarDish: true, pitchAngleDeg: 45, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_bunker', 'rts_radar_array_tower', 'rts_missile_battery', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_command', 'desert_shield', 'arctic_aegis'], 'olive_command');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelMode = pick(options.barrelMode, ['twin', 'quad'], 'quad');
    const hasRadarDish = options.hasRadarDish !== undefined ? Boolean(options.hasRadarDish) : true;
    const pitchAngleDeg = clamp(options.pitchAngleDeg, 10, 65, 32);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelMode, hasRadarDish, pitchAngleDeg, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_command: { armor: '#4E6248', trim: '#2E343B', concrete: '#757B84', gunmetal: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#E5A93B' },
        desert_shield: { armor: '#C2A378', trim: '#463E36', concrete: '#8E8476', gunmetal: '#3E434A', brass: '#C9963E', glow: '#FF6B35', stripe: '#D9822B' },
        arctic_aegis: { armor: '#DCE4EC', trim: '#3B4856', concrete: '#7D8996', gunmetal: '#424B57', brass: '#B8C4D0', glow: '#00E5FF', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_command;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pitchRad = THREE.MathUtils.degToRad(pitchAngleDeg);
    const L = strictLayout({
        S,
        rPlinth: 1.62 * S,
        plinthH: 0.28 * S,
        pedestalW: 1.56 * S,
        pedestalH: 0.80 * S,
        pedestalD: 1.56 * S,
        rSlew: 0.78 * S,
        slewH: 0.14 * S,
        yawPivotY: 1.18 * S,
        deckW: 1.46 * S,
        deckH: 0.24 * S,
        deckD: 1.50 * S,
        trunnionLocalY: 0.76 * S,
        trunnionLocalZ: 0.08 * S,
        cheekX: 0.58 * S,
        cradleW: 0.92 * S,
        cradleH: 0.56 * S,
        cradleD: 0.90 * S,
        barrelLen: 1.78 * S,
        rBarrelBase: 0.072 * S,
        rBarrelTip: 0.044 * S,
        recoilStroke: 0.24 * S,
        pitchRad
    });

    const smooth = roleProfile && roleProfile.smoothness ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.45) : 2.45;

    const matConcrete = makeMat('mat_aa_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.03 });
    const matArmor = makeMat('mat_aa_armor', 'primary_surface', { color: pal.armor, roughness: 0.48, metalness: 0.16, microKind: 'panel_lines', weathering: 'subtle' });
    const matTrim = makeMat('mat_aa_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'rubber' });
    const matGunmetal = makeMat('mat_aa_gunmetal', 'metal_hardware', { color: pal.gunmetal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matSlew = makeMat('mat_aa_slew_ring', 'metal_hardware', { color: pal.gunmetal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_aa_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matChrome = makeMat('mat_aa_chrome', 'metal_hardware', { color: '#C8D3DF', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matOptic = makeMat('mat_aa_optic_glass', 'glass_clear', { color: '#4AC6FF', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.82, depthWrite: false });
    const matGlow = makeMat('mat_aa_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_command;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aa_armor) matByName.mat_aa_armor.color.set(p.armor);
        if (matByName.mat_aa_trim) matByName.mat_aa_trim.color.set(p.trim);
        if (matByName.mat_aa_concrete) matByName.mat_aa_concrete.color.set(p.concrete);
        if (matByName.mat_aa_gunmetal) matByName.mat_aa_gunmetal.color.set(p.gunmetal);
        if (matByName.mat_aa_slew_ring) matByName.mat_aa_slew_ring.color.set(p.gunmetal);
        if (matByName.mat_aa_brass) matByName.mat_aa_brass.color.set(p.brass);
        if (matByName.mat_aa_beacon) {
            matByName.mat_aa_beacon.color.set(g);
            setDayEmissive(matByName.mat_aa_beacon, g, 0.28);
            setNightEmissive(matByName.mat_aa_beacon, g, 1.55);
        }
    });

    // ---- 1. Static Octagonal Emplacement Base (strictly below yawPivotY) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = makeBeveledExtrude(octPts, L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 });
    const plinth = markNamedPart(makeMesh('aa_concrete_plinth', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const pedBaseY = L.plinthH - 0.02 * S;
    const pedestal = markNamedPart(makeMesh('aa_armored_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.08 * S, 2, smooth, 0.86)), matArmor));
    pedestal.position.set(0, pedBaseY + L.pedestalH * 0.5, 0);
    animGroup.add(pedestal);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.52 * S, 0.54 * S, 0.04 * S, 2, smooth, 0.72));
    const boltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0.04 * S, 0.055 * S], [0, 0.055 * S]], 6);
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
        const bx = Math.cos(ang) * 0.84 * S;
        const bz = Math.sin(ang) * 0.84 * S;
        const but = makeMesh(`aa_base_buttress_${b + 1}`, buttressGeo, matTrim);
        but.position.set(bx, pedBaseY + 0.25 * S, bz);
        but.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(but);

        const bolt = makeMesh(`aa_anchor_bolt_${b + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * 1.24 * S, L.plinthH - 0.01 * S, Math.sin(ang) * 1.24 * S);
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.06 * S, 0], [L.rSlew + 0.06 * S, 0.045 * S],
        [L.rSlew, 0.055 * S], [L.rSlew, L.slewH], [0, L.slewH]
    ], 20);
    const slewRing = markNamedPart(makeMesh('aa_slew_ring', slewGeo, matSlew));
    slewRing.position.set(0, pedBaseY + L.pedestalH - 0.02 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    const frontHatch = markNamedPart(makeMesh('aa_service_hatch', makeRecessedPanel(0.56 * S, 0.44 * S, 0.14 * S, 0.055 * S, 0.075 * S, 0.014 * S), matTrim));
    mountOnBounds(frontHatch, pedestal, '+z', 0.018 * S, [0, -0.05 * S, 0], animGroup);

    const matStencil = makeCanvasDecal('mat_aa_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242930';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 30, 0);
            ctx2d.lineTo(i * 64 - 20, 74);
            ctx2d.lineTo(i * 64 - 50, 74);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AA-04', w * 0.5, h * 0.58, w * 0.84);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(42, h - 54, w - 84, 18);
    }, { width: 512, height: 384, roughness: 0.44, metalness: 0.10 });
    mountSurfaceDecal('aa_hatch_stencil', frontHatch, matStencil, [0.42 * S, 0.30 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.004 * S, parent: animGroup });

    // Low-profile asymmetric generator box & conduit strictly below yawPivotY - 0.14 * S
    const genBox = markNamedPart(makeMesh('aa_aux_generator', makeRoundedBox(0.46 * S, 0.44 * S, 0.36 * S, 0.04 * S, 2, smooth), matTrim));
    genBox.position.set(0.36 * S, pedBaseY + 0.22 * S, -0.92 * S);
    animGroup.add(genBox);

    const cablePts = [
        [0.14 * S, pedBaseY + 0.32 * S, -0.92 * S],
        [-0.08 * S, pedBaseY + 0.30 * S, -0.96 * S],
        [-0.24 * S, pedBaseY + 0.18 * S, -0.84 * S],
        [-0.24 * S, pedBaseY + 0.18 * S, -0.68 * S]
    ];
    const cableMesh = makeMesh('aa_power_conduit', makeTaperedTube(cablePts, 0.042 * S, 10, 8), matGunmetal);
    animGroup.add(cableMesh);

    const portFlange = makeMesh('aa_power_port', makeLatheProfile([[0, 0], [0.10 * S, 0], [0.10 * S, 0.04 * S], [0.075 * S, 0.04 * S], [0.075 * S, 0.12 * S], [0, 0.12 * S]], 12), matGunmetal);
    portFlange.rotation.x = -Math.PI * 0.5;
    portFlange.position.set(0.36 * S, pedBaseY + 0.22 * S, -1.08 * S);
    animGroup.add(portFlange);

    // ---- 2. Rotating Turret Carriage (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deck = markNamedPart(makeMesh('aa_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, smooth, 0.94)), matArmor));
    deck.position.set(0, L.deckH * 0.5, -0.04 * S);
    turretYaw.add(deck);

    const cheekPts = [
        [-0.52 * S, 0], [0.56 * S, 0], [0.46 * S, 0.42 * S],
        [0.24 * S, L.trunnionLocalY + 0.12 * S], [-0.14 * S, L.trunnionLocalY + 0.12 * S],
        [-0.48 * S, 0.44 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.16 * S, 0.024 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.055 * S], [0.10 * S, 0.075 * S], [0, 0.075 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`aa_trunnion_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cheekX, L.deckH - 0.04 * S, 0.04 * S);
        turretYaw.add(cheek);

        const cap = makeMesh(`aa_trunnion_cap_${tag}`, trunnionCapGeo, matGunmetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekX + 0.07 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear fire-control bustle + cooling louvers + telemetry screen (back_34 detail)
    const bustle = markNamedPart(makeMesh('aa_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.66 * S, 0.56 * S, 0.06 * S, 2, smooth, 0.92)), matArmor));
    bustle.position.set(0, L.deckH + 0.30 * S, -0.62 * S);
    turretYaw.add(bustle);

    const finGeo = makeRoundedBox(0.56 * S, 0.032 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`aa_bustle_louver_${f + 1}`, finGeo, matTrim);
        fin.position.set(-0.22 * S, L.deckH + 0.16 * S + f * 0.11 * S, -0.90 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const rearScreenHost = makeMesh('aa_telemetry_panel', makeRecessedPanel(0.36 * S, 0.28 * S, 0.08 * S, 0.035 * S, 0.045 * S, 0.01 * S, { upAxis: '-z' }), matTrim);
    mountOnBounds(rearScreenHost, bustle, '-z', 0.014 * S, [0.30 * S, 0.06 * S, 0], turretYaw);

    const matScreen = makeCanvasDecal('mat_aa_radar_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        for (const r of [0.38, 0.25, 0.12]) {
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, h * r, 0, Math.PI * 2); ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.24);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF3B6B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.68, h * 0.34, 12, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('aa_telemetry_screen', rearScreenHost, matScreen, [0.27 * S, 0.19 * S], { face: '-z', insideRecess: true, surfaceOffset: 0.004 * S, parent: turretYaw });

    // Hero Asymmetry: Right-side (-X) Electro-Optical Target Pod & Left-side (+X) Ammo Crate + Whip Antenna
    const opticPod = markNamedPart(makeMesh('aa_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.44 * S, 0.05 * S, 2, smooth)), matTrim));
    opticPod.position.set(-(L.cheekX + 0.22 * S), L.deckH + 0.36 * S, 0.14 * S);
    turretYaw.add(opticPod);

    const lensBezel = makeMesh('aa_optic_bezel', makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.05 * S], [0.085 * S, 0.065 * S], [0, 0.065 * S]], 14), matGunmetal);
    lensBezel.rotation.x = Math.PI * 0.5;
    lensBezel.position.set(-(L.cheekX + 0.22 * S), L.deckH + 0.38 * S, 0.35 * S);
    const lensGlass = makeMesh('aa_optic_lens', new THREE.SphereGeometry(0.082 * S, 12, 10), matOptic, false);
    lensGlass.scale.set(1, 1, 0.45);
    lensGlass.position.set(-(L.cheekX + 0.22 * S), L.deckH + 0.38 * S, 0.40 * S);
    const opticGlow = makeMesh('aa_optic_led', new THREE.SphereGeometry(0.032 * S, 8, 8), matGlow, false);
    opticGlow.position.set(-(L.cheekX + 0.31 * S), L.deckH + 0.48 * S, 0.35 * S);
    turretYaw.add(lensBezel, lensGlass, opticGlow);

    const sideCrate = markNamedPart(makeMesh('aa_spare_ammo_crate', makeRoundedBox(0.28 * S, 0.32 * S, 0.48 * S, 0.035 * S, 2, smooth), matTrim));
    sideCrate.position.set(L.cheekX + 0.20 * S, L.deckH + 0.22 * S, -0.34 * S);
    const crateStrap = makeMesh('aa_crate_strap', makeRoundedBox(0.30 * S, 0.06 * S, 0.50 * S, 0.012 * S, 1, 2.5), matBrass);
    crateStrap.position.set(L.cheekX + 0.20 * S, L.deckH + 0.22 * S, -0.34 * S);
    turretYaw.add(sideCrate, crateStrap);

    const antPts = [
        [0.48 * S, L.deckH + 0.60 * S, -0.78 * S],
        [0.52 * S, L.deckH + 1.02 * S, -0.84 * S],
        [0.57 * S, L.deckH + 1.44 * S, -0.92 * S]
    ];
    const whipAnt = makeMesh('aa_whip_antenna', makeTaperedTube(antPts, [0.022 * S, 0.014 * S, 0.008 * S], 8, 6), matGunmetal);
    const antTip = makeMesh('aa_antenna_beacon', new THREE.SphereGeometry(0.034 * S, 8, 8), matGlow, false);
    antTip.position.set(0.57 * S, L.deckH + 1.45 * S, -0.92 * S);
    turretYaw.add(whipAnt, antTip);

    // Optional Rotating Top Tracking Radar (rotor_pivot)
    if (hasRadarDish) {
        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, L.deckH + 0.62 * S, -0.62 * S], {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const mastGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.13 * S, 0.10 * S], [0.08 * S, 0.12 * S], [0.08 * S, 0.34 * S], [0, 0.34 * S]], 12);
        radarPivot.add(makeMesh('aa_radar_mast', mastGeo, matSlew));
        mastGeo.dispose();

        const dishMesh = markNamedPart(makeMesh('aa_radar_dish', makeCurvedPatch(0.84 * S, 0.44 * S, 0.045 * S, 0.95, 0.55, { segX: 12, segY: 8, oval: 0.75 }), matArmor));
        dishMesh.position.set(0, 0.42 * S, -0.02 * S);
        dishMesh.rotation.x = -0.18;
        radarPivot.add(dishMesh);

        const dishRim = makeMesh('aa_radar_back_brace', makeRoundedBox(0.58 * S, 0.14 * S, 0.12 * S, 0.03 * S, 2, smooth), matTrim);
        dishRim.position.set(0, 0.38 * S, -0.08 * S);
        radarPivot.add(dishRim);

        makeStrutBetween('aa_radar_feed_arm', [0, 0.38 * S, 0.0], [0, 0.44 * S, 0.24 * S], 0.022 * S, matGunmetal, { parent: radarPivot, embed: 0.02 * S });
        const feedHorn = makeMesh('aa_radar_emitter', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
        feedHorn.position.set(0, 0.45 * S, 0.25 * S);
        radarPivot.add(feedHorn);
    }

    // ---- 3. Elevating Gun Cradle & Recoil Assembly ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 8] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-L.pitchRad, 0, 0] });

    const mantlet = markNamedPart(makeMesh('aa_gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.06 * S, 2, smooth)), matArmor));
    mantlet.position.set(0, 0, 0.04 * S);
    barrelPitchOffset.add(mantlet);

    const breechCap = makeMesh('aa_breech_housing', makeRoundedBox(L.cradleW * 0.84, L.cradleH * 0.78, 0.22 * S, 0.04 * S, 2, smooth), matGunmetal);
    breechCap.position.set(0, 0.02 * S, -0.44 * S);
    barrelPitchOffset.add(breechCap);

    // Side Ammo Feed Drums (scale with twin vs quad mode)
    const drumGeo = makeLatheProfile([
        [0, -0.14 * S], [0.22 * S, -0.14 * S], [0.24 * S, -0.11 * S],
        [0.24 * S, 0.11 * S], [0.22 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const drumCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.03 * S], [0, 0.03 * S]], 10);
    const drumYList = barrelMode === 'quad' ? [-0.10 * S, 0.16 * S] : [0.04 * S];
    for (const sgn of [-1, 1]) {
        for (const [di, dy] of drumYList.entries()) {
            const tag = `${sgn > 0 ? 'l' : 'r'}_${di + 1}`;
            const drum = makeMesh(`aa_ammo_drum_${tag}`, drumGeo, matTrim);
            drum.rotation.z = -sgn * Math.PI * 0.5;
            drum.position.set(sgn * (L.cradleW * 0.5 + 0.08 * S), dy, -0.10 * S);
            barrelPitchOffset.add(drum);

            const cap = makeMesh(`aa_ammo_cap_${tag}`, drumCapGeo, matBrass);
            cap.rotation.z = -sgn * Math.PI * 0.5;
            cap.position.set(sgn * (L.cradleW * 0.5 + 0.21 * S), dy, -0.10 * S);
            barrelPitchOffset.add(cap);
        }
    }
    drumGeo.dispose();
    drumCapGeo.dispose();

    // Coupled Twin Hydraulic Elevation Actuators (turret_yaw_pivot -> barrel_pitch_offset)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `aa_elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw, [sgn * 0.42 * S, L.deckH + 0.04 * S, 0.46 * S],
            barrelPitchOffset, [sgn * 0.42 * S, -0.18 * S, 0.34 * S],
            [0.046 * S, 0.028 * S],
            { cylinder: matGunmetal, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.85 }
        );
    }

    // Recoil Slide Pivot (prismatic_slide along -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsets = barrelMode === 'quad'
        ? [[-0.22 * S, 0.14 * S], [0.22 * S, 0.14 * S], [-0.22 * S, -0.14 * S], [0.22 * S, -0.14 * S]]
        : [[-0.22 * S, 0], [0.22 * S, 0]];

    const barrelProfile = [
        [0, 0],
        [L.rBarrelBase * 1.35, 0],
        [L.rBarrelBase * 1.35, 0.42 * S],
        [L.rBarrelBase * 1.05, 0.48 * S],
        [L.rBarrelBase * 0.92, 0.86 * S],
        [L.rBarrelTip * 1.12, 0.90 * S],
        [L.rBarrelTip, L.barrelLen - 0.24 * S],
        [L.rBarrelTip * 1.48, L.barrelLen - 0.18 * S],
        [L.rBarrelTip * 1.62, L.barrelLen],
        [L.rBarrelTip * 0.72, L.barrelLen],
        [L.rBarrelTip * 0.64, L.barrelLen - 0.10 * S],
        [0, L.barrelLen - 0.10 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const jacketGeo = makeLatheProfile([
        [0, 0], [L.rBarrelBase * 1.52, 0], [L.rBarrelBase * 1.52, 0.06 * S],
        [L.rBarrelBase * 1.38, 0.08 * S], [L.rBarrelBase * 1.38, 0.28 * S],
        [L.rBarrelBase * 1.52, 0.30 * S], [L.rBarrelBase * 1.52, 0.36 * S], [0, 0.36 * S]
    ], 12);
    jacketGeo.rotateX(Math.PI * 0.5);

    const heatRingGeo = new THREE.TorusGeometry(L.rBarrelTip * 1.28, 0.012 * S, 6, 12);
    for (const [bi, [bx, by]] of barrelOffsets.entries()) {
        const bMesh = markNamedPart(makeMesh(`aa_autocannon_barrel_${bi + 1}`, barrelGeo, matGunmetal));
        bMesh.position.set(bx, by, 0.38 * S);
        recoilPivot.add(bMesh);

        const jacket = makeMesh(`aa_cooling_jacket_${bi + 1}`, jacketGeo, matTrim);
        jacket.position.set(bx, by, 0.44 * S);
        recoilPivot.add(jacket);

        const hRing = makeMesh(`aa_muzzle_glow_${bi + 1}`, heatRingGeo, matGlow, false);
        hRing.position.set(bx, by, 0.38 * S + L.barrelLen - 0.20 * S);
        recoilPivot.add(hRing);
    }
    barrelGeo.dispose();
    jacketGeo.dispose();
    heatRingGeo.dispose();

    const clampH = barrelMode === 'quad' ? 0.42 * S : 0.16 * S;
    const barrelClamp = makeMesh('aa_barrel_stabilizer_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, clampH, 0.12 * S, 0.025 * S, 2, smooth)), matBrass);
    barrelClamp.position.set(0, 0, 1.18 * S);
    recoilPivot.add(barrelClamp);

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.38 * S + L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYaw, [0, L.deckH + 0.64 * S, -0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [0.36 * S, pedBaseY + 0.22 * S, -1.20 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, pedestal, slewRing], { name: 'col_aa_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deck, bustle, opticPod], { name: 'col_aa_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_aa_barrels', type: 'box', parentNode: barrelPitchOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}