// Asset: rts_flak_turret | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS Anti-Air Flak Turret with octagonal armored bunker, 360-deg yaw turret,
// elevating twin/quad flak cannons, prismatic recoil, telescoping hydraulics, and optional radar pod.

export const meta = {
    id: 'rts_flak_turret',
    name: 'RTS Flak Turret',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'anti_air', 'rotary_yaw', 'elevating_barrels', 'recoil_slide'],
    sceneTags: ['rts', 'turret', 'flak', 'anti_air', 'defense', 'military', 'bunker', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_olive', options: ['allied_olive', 'desert_sand', 'arctic_slate', 'crimson_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'select', group: 'structure', default: 'quad', options: ['twin', 'quad'] },
        hasRadarPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quad Flak Battery', values: { colorway: 'allied_olive', accentColor: '', barrelCount: 'quad', hasRadarPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Twin AA', values: { colorway: 'desert_sand', accentColor: '', barrelCount: 'twin', hasRadarPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Fortress Flak', values: { colorway: 'crimson_guard', accentColor: '', barrelCount: 'quad', hasRadarPod: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Alert Radar', values: { colorway: 'arctic_slate', accentColor: '#00E5FF', barrelCount: 'quad', hasRadarPod: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Twin Radar Bastion', values: { colorway: 'allied_olive', accentColor: '#FF9E2C', barrelCount: 'twin', hasRadarPod: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_radar_station', 'rts_missile_battery', 'rts_command_bunker', 'rts_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCogPoints, makeCurvedPatch, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_olive', 'desert_sand', 'arctic_slate', 'crimson_guard'], 'allied_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = pick(options.barrelCount, ['twin', 'quad'], 'quad');
    const hasRadarPod = options.hasRadarPod !== undefined ? Boolean(options.hasRadarPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const isQuad = barrelCount === 'quad';

    setAppliedOptions({ colorway, accentColor, barrelCount, hasRadarPod, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_olive: { armor: '#4E5D46', trim: '#363E34', concrete: '#6A7078', steel: '#9AA6B2', brass: '#D4A24C', glow: '#00E5FF', stripe: '#E6B84C' },
        desert_sand: { armor: '#C4A676', trim: '#5E4E38', concrete: '#8A8072', steel: '#A8B0B8', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#3A3E46' },
        arctic_slate: { armor: '#B4C2D0', trim: '#424E5E', concrete: '#76828E', steel: '#CFD8E2', brass: '#D4A24C', glow: '#00E5FF', stripe: '#D95B38' },
        crimson_guard: { armor: '#9A323C', trim: '#363A42', concrete: '#5E646E', steel: '#B0BAC4', brass: '#D4A24C', glow: '#FF3B6B', stripe: '#F0C040' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinthBot: 1.38 * S,
        rPlinthTop: 1.24 * S,
        plinthH: 0.26 * S,
        rPedestalBot: 1.06 * S,
        rPedestalTop: 0.86 * S,
        pedestalH: 0.94 * S,
        pedestalTopY: 1.18 * S,
        rSlew: 0.78 * S,
        slewH: 0.14 * S,
        yawPivotY: 1.30 * S,
        deckW: 1.22 * S,
        deckH: 0.24 * S,
        deckD: 1.36 * S,
        trunnionY: 0.56 * S,
        trunnionZ: 0.10 * S,
        cradleHalfW: 0.44 * S,
        receiverW: 0.66 * S,
        receiverH: 0.40 * S,
        receiverD: 0.72 * S,
        barrelLen: 1.48 * S,
        barrelStartZ: 0.26 * S,
        barrelTipZ: 1.74 * S,
        rBarrelBase: 0.072 * S,
        rBarrelTip: 0.044 * S,
        recoilStroke: 0.20 * S,
        restPitchRad: -0.28
    });

    const matConcrete = makeMat('mat_flak_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_flak_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.50, metalness: 0.18, hdrMetalness: 0.34, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_flak_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_flak_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_flak_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRadarDish = makeMat('mat_flak_radar_dish', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_flak_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_flak_optic_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGlow = makeMat('mat_flak_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flak_concrete) matByName.mat_flak_concrete.color.set(p.concrete);
        if (matByName.mat_flak_armor) matByName.mat_flak_armor.color.set(p.armor);
        if (matByName.mat_flak_trim) matByName.mat_flak_trim.color.set(p.trim);
        if (matByName.mat_flak_steel) matByName.mat_flak_steel.color.set(p.steel);
        if (matByName.mat_flak_radar_dish) matByName.mat_flak_radar_dish.color.set(p.steel);
        if (matByName.mat_flak_optic_glass) {
            setDayEmissive(matByName.mat_flak_optic_glass, g, 0.12);
            setNightEmissive(matByName.mat_flak_optic_glass, g, 0.55);
        }
        if (matByName.mat_flak_beacon) {
            matByName.mat_flak_beacon.color.set(g);
            setDayEmissive(matByName.mat_flak_beacon, g, 0.28);
            setNightEmissive(matByName.mat_flak_beacon, g, 1.60);
        }
    });

    // 1. Static Octagonal Concrete Plinth & Outrigger Stabilizers
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot, 0.08 * S],
        [L.rPlinthTop, L.plinthH - 0.03 * S], [L.rPlinthTop - 0.04 * S, L.plinthH], [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('flak_plinth_base', plinthGeo, matConcrete));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.22 * S, 0.54 * S, 0.03 * S, 2, 2.5));
    const padGeo = makeRoundedBox(0.36 * S, 0.07 * S, 0.30 * S, 0.02 * S, 1, 2.5);
    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.04 * S], [0, 0.04 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const dx = Math.sin(ang), dz = Math.cos(ang);
        const leg = makeMesh(`flak_outrigger_${i + 1}`, outriggerGeo, matTrim);
        leg.position.set(dx * 1.04 * S, 0.14 * S, dz * 1.04 * S);
        leg.rotation.y = ang;
        const pad = makeMesh(`flak_outrigger_pad_${i + 1}`, padGeo, matRubber);
        pad.position.set(dx * 1.24 * S, 0.035 * S, dz * 1.24 * S);
        pad.rotation.y = ang;
        const bolt = makeMesh(`flak_outrigger_bolt_${i + 1}`, anchorBoltGeo, matBrass);
        bolt.position.set(dx * 1.24 * S, 0.068 * S, dz * 1.24 * S);
        animGroup.add(leg, pad, bolt);
    }
    outriggerGeo.dispose(); padGeo.dispose(); anchorBoltGeo.dispose();

    // 2. Tapered Octagonal Armored Bunker Pedestal
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPedestalBot, 0], [L.rPedestalBot, 0.10 * S],
        [L.rPedestalTop, L.pedestalH - 0.05 * S], [L.rPedestalTop - 0.05 * S, L.pedestalH], [0, L.pedestalH]
    ], 8));
    const pedestalMesh = markNamedPart(makeMesh('flak_bunker_pedestal', pedGeo, matArmor));
    pedestalMesh.rotation.y = Math.PI / 8;
    pedestalMesh.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(pedestalMesh);

    const armorRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.68 * S, 0.16 * S, 0.024 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`flak_pedestal_buttress_${sgn > 0 ? 'l' : 'r'}`, armorRibGeo, matTrim);
        rib.position.set(sgn * 0.90 * S, L.plinthH + 0.34 * S, 0);
        rib.rotation.z = sgn * 0.16;
        animGroup.add(rib);
    }
    armorRibGeo.dispose();

    // Recessed Front Service Hatch + Hazard Stencil (strictly proud of tapered shaft)
    const frontHatch = markNamedPart(makeMesh('flak_front_hatch', makeRecessedPanel(0.56 * S, 0.54 * S, 0.16 * S, 0.065 * S, 0.08 * S, 0.014 * S), matTrim));
    mountOnBounds(frontHatch, pedestalMesh, '+z', 0.025 * S, [0, -0.04 * S, 0], animGroup);

    const matHazardDecal = makeCanvasDecal('mat_flak_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.20);
        ctx2d.fillStyle = '#1E2228';
        for (let sx = -w; sx < w * 2; sx += 54) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 26, 0);
            ctx2d.lineTo(sx + 6, h * 0.20); ctx2d.lineTo(sx - 20, h * 0.20);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, h * 0.28, w - 48, h * 0.62);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AA-04', w * 0.5, h * 0.58, w - 76);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('FLAK', w * 0.5, h * 0.79, w - 76);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.12 });
    mountSurfaceDecal('flak_hazard_stencil', frontHatch, matHazardDecal, [0.40 * S, 0.38 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Power Junction & Cooling Fins (back-3/4 polish, strictly below yaw sweep)
    const rearPanel = makeMesh('flak_rear_junction', makeRecessedPanel(0.54 * S, 0.48 * S, 0.14 * S, 0.055 * S, 0.07 * S, 0.012 * S, { face: '-z' }), matTrim);
    mountOnBounds(rearPanel, pedestalMesh, '-z', 0.025 * S, [0, -0.05 * S, 0], animGroup);

    const finGeo = makeRoundedBox(0.38 * S, 0.04 * S, 0.08 * S, 0.01 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`flak_rear_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, L.plinthH + 0.28 * S + f * 0.11 * S, -0.96 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Low-Profile Asymmetric Auxiliary Battery Box on -X (strictly below yawPivotY - 0.14*S)
    const auxBox = makeMesh('flak_aux_power_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.42 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matTrim);
    auxBox.position.set(-1.02 * S, L.plinthH + 0.22 * S, -0.14 * S);
    const auxLed = makeMesh('flak_aux_status_led', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
    auxLed.position.set(-1.16 * S, L.plinthH + 0.34 * S, 0.02 * S);
    animGroup.add(auxBox, auxLed);

    // Machined Slew Ring & Horizontal Ring Gear
    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.05 * S, 0], [L.rSlew + 0.05 * S, 0.05 * S],
        [L.rSlew, 0.06 * S], [L.rSlew, L.slewH], [0, L.slewH]
    ], 20);
    const slewRing = markNamedPart(makeMesh('flak_slew_ring', slewGeo, matTrim));
    slewRing.position.set(0, L.pedestalTopY - 0.02 * S, 0);
    animGroup.add(slewRing);

    const ringGearGeo = makeBeveledExtrude(makeCogPoints(24, L.rSlew + 0.03 * S, L.rSlew - 0.03 * S, 0.48), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 });
    const ringGear = makeMesh('flak_slew_gear', ringGearGeo, matBrass);
    ringGear.position.set(0, L.pedestalTopY + 0.055 * S, 0);
    animGroup.add(ringGear);

    // 3. Rotating Turret Assembly (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretDeck = markNamedPart(makeMesh('flak_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45)), matArmor));
    turretDeck.position.set(0, L.deckH * 0.5, -0.06 * S);
    turretYawPivot.add(turretDeck);

    // Rear Counterweight Bustle & Twin Spare Drum Magazines
    const bustleMesh = markNamedPart(makeMesh('flak_turret_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.44 * S, 0.56 * S, 0.05 * S, 2, 2.45, 0.92)), matArmor));
    bustleMesh.position.set(0, L.deckH + 0.20 * S, -0.58 * S);
    turretYawPivot.add(bustleMesh);

    const drumGeo = makeLatheProfile([
        [0, -0.14 * S], [0.16 * S, -0.14 * S], [0.18 * S, -0.11 * S],
        [0.18 * S, 0.11 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    const drumCapGeo = makeLatheProfile([[0, -0.155 * S], [0.09 * S, -0.155 * S], [0.09 * S, 0.155 * S], [0, 0.155 * S]], 10);
    drumCapGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const drum = makeMesh(`flak_spare_drum_${sgn > 0 ? 'l' : 'r'}`, drumGeo, matTrim);
        drum.position.set(sgn * 0.30 * S, L.deckH + 0.44 * S, -0.60 * S);
        const cap = makeMesh(`flak_spare_drum_cap_${sgn > 0 ? 'l' : 'r'}`, drumCapGeo, matBrass);
        cap.position.set(sgn * 0.30 * S, L.deckH + 0.44 * S, -0.60 * S);
        turretYawPivot.add(drum, cap);
    }
    drumGeo.dispose(); drumCapGeo.dispose();

    // Twin Sculpted Side Trunnion Cheeks
    const cheekPts = [
        [-0.36 * S, 0], [0.42 * S, 0], [0.34 * S, 0.44 * S],
        [0.14 * S, 0.54 * S], [-0.24 * S, 0.46 * S], [-0.36 * S, 0.18 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.16 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`flak_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * (L.cradleHalfW + 0.06 * S), L.deckH - 0.03 * S, 0.02 * S);
        const cap = makeMesh(`flak_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matSteel);
        cap.position.set(sgn * (L.cradleHalfW + 0.14 * S), L.trunnionY, L.trunnionZ);
        turretYawPivot.add(cheek, cap);
    }
    cheekGeo.dispose(); trunnionCapGeo.dispose();

    // Asymmetric Left-Side Optical Rangefinder & Targeting Sensor (-X on turret)
    const rangefinder = markNamedPart(makeMesh('flak_optical_rangefinder', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.36 * S, 0.03 * S, 2, 2.5)), matTrim));
    rangefinder.position.set(-(L.cradleHalfW + 0.22 * S), L.deckH + 0.34 * S, 0.12 * S);
    turretYawPivot.add(rangefinder);

    const lensBezel = makeMesh('flak_optic_bezel', makeLatheProfile([[0.05 * S, 0], [0.088 * S, 0], [0.088 * S, 0.06 * S], [0.068 * S, 0.06 * S], [0.068 * S, 0.02 * S], [0.05 * S, 0.02 * S]], 14), matSteel);
    lensBezel.rotation.x = Math.PI * 0.5;
    lensBezel.position.set(-(L.cradleHalfW + 0.22 * S), L.deckH + 0.34 * S, 0.29 * S);
    const lensGlass = makeMesh('flak_optic_lens', new THREE.SphereGeometry(0.068 * S, 12, 8), matGlass, false);
    lensGlass.scale.set(1, 1, 0.45);
    lensGlass.position.set(-(L.cradleHalfW + 0.22 * S), L.deckH + 0.34 * S, 0.32 * S);
    turretYawPivot.add(lensBezel, lensGlass);

    // Top Turret Status Beacon (rear-left of bustle)
    const beaconBase = makeMesh('flak_beacon_mount', makeLatheProfile([[0, 0], [0.08 * S, 0], [0.065 * S, 0.06 * S], [0, 0.06 * S]], 10), matTrim);
    beaconBase.position.set(-0.36 * S, L.deckH + 0.41 * S, -0.78 * S);
    const beaconBulb = makeMesh('flak_status_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(-0.36 * S, L.deckH + 0.50 * S, -0.78 * S);
    turretYawPivot.add(beaconBase, beaconBulb);

    // Optional Asymmetric Tracking Radar Pod (+X on turret_yaw_pivot -> zero sweep clip)
    if (hasRadarPod) {
        const podBracket = makeMesh('flak_radar_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.32 * S, 0.03 * S, 2, 2.5)), matTrim);
        podBracket.position.set(L.cradleHalfW + 0.22 * S, L.deckH + 0.36 * S, -0.26 * S);
        turretYawPivot.add(podBracket);

        makeStrutBetween('flak_radar_mast', [L.cradleHalfW + 0.22 * S, L.deckH + 0.48 * S, -0.26 * S], [L.cradleHalfW + 0.22 * S, L.deckH + 0.78 * S, -0.26 * S], 0.048 * S, matSteel, { parent: turretYawPivot, embed: 0.03 * S });

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [L.cradleHalfW + 0.22 * S, L.deckH + 0.80 * S, -0.26 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const radarHub = makeMesh('flak_radar_hub', makeLatheProfile([[0, -0.05 * S], [0.08 * S, -0.05 * S], [0.08 * S, 0.09 * S], [0, 0.09 * S]], 10), matTrim);
        const dishMesh = markNamedPart(makeMesh('flak_radar_dish', makeCurvedPatch(0.56 * S, 0.28 * S, 0.036 * S, 0.45, 0.22, { segX: 10, segY: 6, oval: 0.35 }), matRadarDish));
        dishMesh.position.set(0, 0.14 * S, -0.04 * S);
        const feedArm = makeStrutBetween('flak_radar_feed_arm', [0, 0.14 * S, -0.02 * S], [0, 0.16 * S, 0.18 * S], 0.018 * S, matSteel, { parent: radarPivot, embed: 0.02 * S });
        const feedTip = makeMesh('flak_radar_feed_tip', new THREE.SphereGeometry(0.036 * S, 8, 6), matGlow, false);
        feedTip.position.set(0, 0.16 * S, 0.19 * S);
        radarPivot.add(radarHub, dishMesh, feedArm, feedTip);
    }

    // 4. Elevating Cannon Cradle (barrel_pitch_pivot -> barrel_pitch_offset)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 8] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', [L.restPitchRad, 0, 0]);

    const receiverMesh = markNamedPart(makeMesh('flak_cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.045 * S, 2, 2.45)), matTrim));
    receiverMesh.position.set(0, 0, -0.04 * S);
    barrelPitchOffset.add(receiverMesh);

    const topShield = makeMesh('flak_breech_cover', bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW - 0.08 * S, 0.10 * S, L.receiverD - 0.08 * S, 0.025 * S, 2, 2.5)), matArmor);
    topShield.position.set(0, L.receiverH * 0.5 + 0.03 * S, -0.06 * S);
    barrelPitchOffset.add(topShield);

    // Side Ammo Feed Boxes mounted on the Receiver Cradle
    const ammoBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.36 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const box = makeMesh(`flak_ammo_feed_${sgn > 0 ? 'l' : 'r'}`, ammoBoxGeo, matArmor);
        box.position.set(sgn * (L.receiverW * 0.5 + 0.06 * S), -0.02 * S, -0.08 * S);
        barrelPitchOffset.add(box);
    }
    ammoBoxGeo.dispose();

    // Telescoping Hydraulic Elevation Pistons bridging turretDeck -> barrelPitchOffset
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `flak_elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYawPivot, [sgn * 0.24 * S, L.deckH - 0.02 * S, 0.44 * S],
            barrelPitchOffset, [sgn * 0.24 * S, -L.receiverH * 0.44, 0.18 * S],
            [0.042 * S, 0.024 * S], { cylinder: matTrim, rod: matSteel },
            { embed: 0.025 * S, maxStrokeRatio: 1.55 }
        );
    }

    // 5. Recoiling Flak Barrels Assembly (recoil_pivot)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsets = isQuad
        ? [[-0.17 * S, 0.10 * S], [0.17 * S, 0.10 * S], [-0.17 * S, -0.10 * S], [0.17 * S, -0.10 * S]]
        : [[-0.16 * S, 0], [0.16 * S, 0]];

    const barrelProfileGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrelBase * 1.32, 0], [L.rBarrelBase * 1.32, 0.28 * S],
        [L.rBarrelBase * 1.12, 0.30 * S], [L.rBarrelBase * 1.12, 0.62 * S],
        [L.rBarrelBase * 0.86, 0.66 * S], [L.rBarrelTip * 1.05, 1.24 * S],
        [L.rBarrelTip * 1.05, 1.30 * S], [L.rBarrelTip * 1.72, 1.46 * S],
        [L.rBarrelTip * 1.56, L.barrelLen], [0, L.barrelLen]
    ], 14));
    barrelProfileGeo.rotateX(Math.PI * 0.5);

    const coolCollarGeo = makeLatheProfile([
        [0, 0], [L.rBarrelBase * 1.26, 0], [L.rBarrelBase * 1.26, 0.055 * S], [0, 0.055 * S]
    ], 12);
    coolCollarGeo.rotateX(Math.PI * 0.5);

    const glowRingGeo = new THREE.TorusGeometry(L.rBarrelBase * 1.22, 0.012 * S, 6, 14);

    barrelOffsets.forEach(([bx, by], idx) => {
        const bMesh = markNamedPart(makeMesh(`flak_barrel_${idx + 1}`, barrelProfileGeo, matSteel));
        bMesh.position.set(bx, by, L.barrelStartZ);
        const col1 = makeMesh(`flak_barrel_collar_${idx + 1}`, coolCollarGeo, matBrass);
        col1.position.set(bx, by, L.barrelStartZ + 0.56 * S);
        const gRing = makeMesh(`flak_barrel_heat_ring_${idx + 1}`, glowRingGeo, matGlow, false);
        gRing.position.set(bx, by, L.barrelStartZ + 0.31 * S);
        recoilPivot.add(bMesh, col1, gRing);
        addSocket(`turret_muzzle_${idx + 1}`, recoilPivot, [bx, by, L.barrelTipZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    });
    barrelProfileGeo.dispose(); coolCollarGeo.dispose(); glowRingGeo.dispose();

    // Shared Forward Barrel Clamp Bridge
    const clampH = isQuad ? 0.34 * S : 0.16 * S;
    const barrelClamp = makeMesh('flak_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, clampH, 0.12 * S, 0.024 * S, 2, 2.5)), matTrim);
    barrelClamp.position.set(0, 0, L.barrelStartZ + 0.72 * S);
    recoilPivot.add(barrelClamp);

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelTipZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYawPivot, [0, L.deckH + 0.42 * S, -0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.15 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinthMesh, pedestalMesh, slewRing], { name: 'col_flak_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretDeck, bustleMesh], { name: 'col_flak_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_flak_barrels', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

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