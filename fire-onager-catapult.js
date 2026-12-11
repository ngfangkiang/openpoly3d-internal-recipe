// Asset: fire_onager_catapult | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (chassis_pivot -> barrel_pitch_pivot, gear_pivot, wheel_fl/fr/rl/rr_pivot)
// Sockets: turret_muzzle (vfx_muzzle/projectile), cargo_slot_1 (projectile/prop_small)

export const meta = {
    id: 'fire_onager_catapult',
    name: 'Fire Onager Catapult',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['siege_artillery', 'rotary_winch', 'night_fire_pot'],
    sceneTags: ['catapult', 'onager', 'siege', 'roman', 'fire', 'artillery', 'turret', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'roman_legion', options: ['roman_legion', 'charred_siege', 'imperial_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armLength: { type: 'number', group: 'proportion', default: 2.15, min: 1.75, max: 2.55, step: 0.20 },
        hasShieldAndBrazier: { type: 'boolean', group: 'structure', default: true },
        cockAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Roman Legion Onager',
            values: { colorway: 'roman_legion', accentColor: '', armLength: 2.15, hasShieldAndBrazier: true, cockAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Field Onager',
            values: { colorway: 'charred_siege', accentColor: '', armLength: 1.75, hasShieldAndBrazier: false, cockAmount: 0.15, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Onager',
            values: { colorway: 'imperial_bronze', accentColor: '', armLength: 2.55, hasShieldAndBrazier: true, cockAmount: 0.85, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Fire Barrage',
            values: { colorway: 'roman_legion', accentColor: '#FF7A1A', armLength: 2.35, hasShieldAndBrazier: true, cockAmount: 0.65, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Assault Frame',
            values: { colorway: 'charred_siege', accentColor: '#FF9E2C', armLength: 1.95, hasShieldAndBrazier: false, cockAmount: 0.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['roman_ballista_turret', 'roman_siege_mantlet', 'legionary_watchtower', 'amphora_fire_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['roman_legion', 'charred_siege', 'imperial_bronze'], 'roman_legion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armLength = clamp(options.armLength, 1.75, 2.55, 2.15);
    const hasShieldAndBrazier = options.hasShieldAndBrazier !== undefined ? Boolean(options.hasShieldAndBrazier) : true;
    const cockAmount = clamp(options.cockAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, armLength, hasShieldAndBrazier, cockAmount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        roman_legion: { wood: '#9C6B3F', darkWood: '#6A4223', iron: '#383F48', brass: '#D4A24C', shield: '#9E2A2B', rope: '#C8A878', leather: '#5A3620', pot: '#B85D3B', fire: '#FF7A1A' },
        charred_siege: { wood: '#6E5038', darkWood: '#463122', iron: '#2C3138', brass: '#A68344', shield: '#4E3A32', rope: '#A68E68', leather: '#3F2A1E', pot: '#8C4B36', fire: '#FF5E1A' },
        imperial_bronze: { wood: '#8B5A32', darkWood: '#59351A', iron: '#434A54', brass: '#E2B454', shield: '#7A2030', rope: '#D2B484', leather: '#633B22', pot: '#C46842', fire: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.roman_legion;
    const fireHex = resolveHex(accentColor, pal.fire);

    const L = strictLayout({
        S,
        rWheel: 0.44 * S,
        wheelThick: 0.16 * S,
        frontAxleZ: 0.88 * S,
        rearAxleZ: -0.88 * S,
        trackHalfW: 0.86 * S,
        chassisL: 2.54 * S,
        beamHalfX: 0.56 * S,
        beamW: 0.20 * S,
        beamH: 0.24 * S,
        frameY: 0.62 * S,
        uprightZ: 0.44 * S,
        topBarY: 1.96 * S,
        skeinZ: 0.14 * S,
        skeinY: 0.66 * S,
        rSkein: 0.14 * S,
        armLen: armLength * S,
        rCup: 0.24 * S,
        rPot: 0.18 * S,
        winchZ: -1.00 * S,
        winchY: 0.92 * S,
        rDrum: 0.11 * S,
        rGear: 0.22 * S,
        cockRad: -(0.14 + cockAmount * 0.94),
        hasShieldAndBrazier
    });

    const matWood = makeMat('mat_onager_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matDarkWood = makeMat('mat_onager_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matIron = makeMat('mat_onager_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_onager_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matRope = makeMat('mat_onager_rope', 'secondary_trim', { color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matLeather = makeMat('mat_onager_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather' });
    const matShield = makeMat('mat_onager_shield', 'primary_surface', { color: pal.shield, roughness: 0.60, metalness: 0.04, microKind: 'wood' });
    const matPot = makeMat('mat_onager_pot', 'stone_mineral', { color: pal.pot, roughness: 0.64, metalness: 0.04 });

    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matGearIron = makeMat('mat_gear_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matWinchRope = makeMat('mat_winch_rope', 'secondary_trim', { color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket', aoAxis: 'radial_x' });

    const matFireCore = makeMat('mat_fire_core', 'emissive_core', {
        color: fireHex, roughness: 0.14, metalness: 0.04,
        emissive: fireHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: fireHex, dayEmissiveIntensity: 0.65,
        nightEmissive: fireHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const flameTex = makeVfxAlphaGradient('stylized_flame', { size: 128, colorRamp: ['#FFF4B8', fireHex, '#E83B12', '#7A1208'] });
    const matFireFlame = makeMat('mat_fire_flame', 'emissive_core', {
        color: '#FFFFFF', map: flameTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.02,
        emissive: fireHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: fireHex, dayEmissiveIntensity: 0.55,
        nightEmissive: fireHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.roman_legion;
        const fx = rHex(applied.accentColor, p.fire);
        if (matByName.mat_onager_wood) matByName.mat_onager_wood.color.set(p.wood);
        if (matByName.mat_onager_dark_wood) matByName.mat_onager_dark_wood.color.set(p.darkWood);
        if (matByName.mat_onager_iron) matByName.mat_onager_iron.color.set(p.iron);
        if (matByName.mat_onager_brass) matByName.mat_onager_brass.color.set(p.brass);
        if (matByName.mat_onager_rope) matByName.mat_onager_rope.color.set(p.rope);
        if (matByName.mat_onager_leather) matByName.mat_onager_leather.color.set(p.leather);
        if (matByName.mat_onager_shield) matByName.mat_onager_shield.color.set(p.shield);
        if (matByName.mat_onager_pot) matByName.mat_onager_pot.color.set(p.pot);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_gear_iron) matByName.mat_gear_iron.color.set(p.iron);
        if (matByName.mat_winch_rope) matByName.mat_winch_rope.color.set(p.rope);
        if (matByName.mat_fire_core) {
            matByName.mat_fire_core.color.set(fx);
            setDayEmissive(matByName.mat_fire_core, fx, 0.65);
            setNightEmissive(matByName.mat_fire_core, fx, 1.65);
        }
        if (matByName.mat_fire_flame) {
            setDayEmissive(matByName.mat_fire_flame, fx, 0.55);
            setNightEmissive(matByName.mat_fire_flame, fx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'siege_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Primary Timber Chassis Frame & Deck
    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.chassisL, 0.026 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beam = markNamedPart(makeMesh(`chassis_beam_${tag}`, sideBeamGeo, matWood));
        beam.position.set(sgn * L.beamHalfX, L.frameY, 0);
        chassisPivot.add(beam);
    }
    sideBeamGeo.dispose();

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamHalfX * 2 + L.beamW + 0.08 * S, L.beamH - 0.024 * S, 0.22 * S, 0.022 * S, 2, 2.5));
    for (const [tag, zPos] of [['front', 1.08 * S], ['mid', -0.22 * S], ['rear', -1.08 * S]]) {
        const cb = makeMesh(`chassis_crossbeam_${tag}`, crossBeamGeo, matDarkWood);
        cb.position.set(0, L.frameY, zPos);
        chassisPivot.add(cb);
    }
    crossBeamGeo.dispose();

    const plankGeo = makeRoundedBox(L.beamHalfX * 2 - L.beamW - 0.02 * S, 0.055 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, matDarkWood);
        plank.position.set(0, L.frameY + 0.065 * S, -0.38 * S - i * 0.175 * S);
        plank.rotation.z = (rand() - 0.5) * 0.02;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    // Corner Iron Brackets & Oversized Brass Rivets
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.024 * S, L.beamH + 0.024 * S, 0.16 * S, 0.014 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const br = makeMesh(`chassis_iron_band_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
            br.position.set(sx * L.beamHalfX, L.frameY, sz * 1.08 * S);
            chassisPivot.add(br);
            const rv = makeMesh(`chassis_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(sx * (L.beamHalfX + L.beamW * 0.5 + 0.014 * S), L.frameY + 0.03 * S, sz * 1.08 * S);
            chassisPivot.add(rv);
        }
    }
    bracketGeo.dispose();

    // 2. Axles & 4 Spoked Siege Wheels (Concentric at local [0,0,0], radial_x AO)
    const rimHalfT = L.wheelThick * 0.5;
    const ironTireGeo = makeLatheProfile([
        [L.rWheel - 0.035 * S, -rimHalfT], [L.rWheel, -rimHalfT], [L.rWheel, rimHalfT], [L.rWheel - 0.035 * S, rimHalfT], [L.rWheel - 0.035 * S, -rimHalfT]
    ], 18);
    ironTireGeo.rotateZ(-Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [L.rWheel - 0.11 * S, -rimHalfT * 0.88], [L.rWheel - 0.03 * S, -rimHalfT * 0.88], [L.rWheel - 0.03 * S, rimHalfT * 0.88], [L.rWheel - 0.11 * S, rimHalfT * 0.88], [L.rWheel - 0.11 * S, -rimHalfT * 0.88]
    ], 18);
    felloeGeo.rotateZ(-Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -rimHalfT * 1.35], [0.11 * S, -rimHalfT * 1.35], [0.145 * S, -rimHalfT * 0.75], [0.145 * S, rimHalfT * 0.75], [0.11 * S, rimHalfT * 1.35], [0, rimHalfT * 1.35]
    ], 14);
    hubGeo.rotateZ(-Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.056 * S, 0.048 * S], [0, 0.062 * S]
    ], 10);
    hubCapGeo.rotateZ(-Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(L.wheelThick * 0.52, (L.rWheel - 0.08 * S) * 2, 0.072 * S, 0.014 * S, 1, 2.5);
    const strapGeo = makeRoundedBox(0.14 * S, 0.16 * S, 0.16 * S, 0.014 * S, 1, 2.6);

    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.068 * S, matIron, { parent: chassisPivot, embed: 0.04 * S });
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(`axle_strap_${axleTag}${side}`, strapGeo, matIron);
            strap.position.set(sgn * L.beamHalfX, L.rWheel + 0.07 * S, zPos);
            chassisPivot.add(strap);

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, ironTireGeo, matWheelIron));
            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood));
            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, hubCapGeo, matWheelBrass);
            cap.position.set(sgn * rimHalfT * 1.28, 0, 0);
            if (sgn < 0) cap.rotation.y = Math.PI;
            wPivot.add(cap);
            for (let k = 0; k < 3; k++) {
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${k + 1}`, spokeGeo, matWheelWood);
                sp.rotation.x = (k * Math.PI) / 3;
                wPivot.add(sp);
            }
        }
    }
    ironTireGeo.dispose(); felloeGeo.dispose(); hubGeo.dispose(); hubCapGeo.dispose(); spokeGeo.dispose(); strapGeo.dispose();

    // 3. A-Frame Upright Stanchions & Padded Stop-Crossbar
    const uprightH = L.topBarY - L.frameY + 0.14 * S;
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, uprightH, 0.20 * S, 0.024 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`upright_post_${tag}`, uprightGeo, matWood));
        post.position.set(sgn * L.beamHalfX, L.frameY + uprightH * 0.5 - 0.04 * S, L.uprightZ);
        chassisPivot.add(post);

        makeStrutBetween(`brace_front_${tag}`, [sgn * L.beamHalfX, L.frameY + 0.06 * S, 1.06 * S], [sgn * L.beamHalfX, L.topBarY - 0.18 * S, L.uprightZ], 0.072 * S, matDarkWood, { parent: chassisPivot, embed: 0.04 * S });
        makeStrutBetween(`brace_rear_${tag}`, [sgn * L.beamHalfX, L.frameY + 0.06 * S, -0.36 * S], [sgn * L.beamHalfX, L.topBarY - 0.22 * S, L.uprightZ], 0.072 * S, matDarkWood, { parent: chassisPivot, embed: 0.04 * S });
    }
    uprightGeo.dispose();

    const stopBar = markNamedPart(makeMesh('stop_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.beamHalfX * 2 + 0.34 * S, 0.22 * S, 0.22 * S, 0.026 * S, 2, 2.45)), matDarkWood));
    stopBar.position.set(0, L.topBarY, L.uprightZ);
    chassisPivot.add(stopBar);

    const bumperPad = markNamedPart(makeMesh('stop_bumper_pad', makeRoundedBox(0.54 * S, 0.28 * S, 0.28 * S, 0.06 * S, 2, 2.25), matLeather));
    bumperPad.position.set(0, L.topBarY - 0.02 * S, L.uprightZ - 0.02 * S);
    chassisPivot.add(bumperPad);

    const lashGeo = new THREE.TorusGeometry(0.165 * S, 0.024 * S, 8, 14);
    lashGeo.rotateY(Math.PI * 0.5);
    for (const dx of [-0.18 * S, 0.18 * S]) {
        const lash = makeMesh(`bumper_lash_${dx > 0 ? 'l' : 'r'}`, lashGeo, matRope);
        lash.position.set(dx, L.topBarY - 0.02 * S, L.uprightZ - 0.02 * S);
        chassisPivot.add(lash);
    }
    lashGeo.dispose();

    // 4. Torsion Rope Skein & Exterior Tensioning Capstans
    const skeinHalfW = L.beamHalfX + L.beamW * 0.48;
    const skeinGeo = makeLatheProfile([
        [0, -skeinHalfW], [L.rSkein * 0.92, -skeinHalfW], [L.rSkein * 1.08, -skeinHalfW * 0.45],
        [L.rSkein * 1.15, 0], [L.rSkein * 1.08, skeinHalfW * 0.45], [L.rSkein * 0.92, skeinHalfW], [0, skeinHalfW]
    ], 16);
    skeinGeo.rotateZ(-Math.PI * 0.5);
    const skeinMesh = markNamedPart(makeMesh('torsion_rope_skein', skeinGeo, matRope));
    skeinMesh.position.set(0, L.skeinY, L.skeinZ);
    chassisPivot.add(skeinMesh);
    skeinGeo.dispose();

    const washerGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.18 * S, 0.05 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]], 12);
    washerGeo.rotateZ(-Math.PI * 0.5);
    const capPinGeo = makeRoundedBox(0.05 * S, 0.36 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const washer = makeMesh(`torsion_washer_${tag}`, washerGeo, matIron);
        washer.position.set(sgn * (L.beamHalfX + L.beamW * 0.5), L.skeinY, L.skeinZ);
        if (sgn < 0) washer.rotation.y = Math.PI;
        chassisPivot.add(washer);
        const pin = makeMesh(`torsion_capstan_${tag}`, capPinGeo, matBrass);
        pin.position.set(sgn * (L.beamHalfX + L.beamW * 0.5 + 0.07 * S), L.skeinY, L.skeinZ);
        pin.rotation.x = sgn * 0.35;
        chassisPivot.add(pin);
    }
    washerGeo.dispose(); capPinGeo.dispose();

    // 5. Articulated Throwing Arm + Fire Pot Payload (Zeroed barrel_pitch_pivot -> arm_offset)
    const armPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', chassisPivot, [0, L.skeinY, L.skeinZ], {
        role: 'catapult_arm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 18] }
    }));
    const armOffset = makeOffsetGroup(armPivot, 'arm_offset', { rot: [L.cockRad, 0, 0] });

    const armBeam = markNamedPart(makeMesh('throwing_arm_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.armLen, 0.16 * S, 0.024 * S, 2, 2.45, 0.70)), matWood));
    armBeam.position.set(0, L.armLen * 0.44, 0);
    armOffset.add(armBeam);

    const armBandGeo = makeRoundedBox(0.185 * S, 0.08 * S, 0.185 * S, 0.014 * S, 1, 2.6);
    for (const frac of [0.22, 0.56, 0.80]) {
        const band = makeMesh(`arm_iron_band_${Math.round(frac * 100)}`, armBandGeo, matIron);
        band.position.set(0, L.armLen * frac, 0);
        armOffset.add(band);
    }
    armBandGeo.dispose();

    // Iron-banded Throwing Spoon / Cup
    const cupY = L.armLen * 0.88;
    const cupGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rCup * 0.55, -0.02 * S], [L.rCup * 1.05, 0.09 * S], [L.rCup * 1.02, 0.22 * S],
        [L.rCup * 0.86, 0.22 * S], [L.rCup * 0.82, 0.10 * S], [L.rCup * 0.45, 0.03 * S], [0, 0.02 * S]
    ], 16);
    const cupMesh = markNamedPart(makeMesh('throwing_cup_bowl', cupGeo, matDarkWood));
    cupMesh.position.set(0, cupY, -0.06 * S);
    cupMesh.rotation.x = -0.25;
    armOffset.add(cupMesh);
    cupGeo.dispose();

    const cupRimGeo = new THREE.TorusGeometry(L.rCup * 0.98, 0.022 * S, 8, 16);
    cupRimGeo.rotateX(Math.PI * 0.5);
    const cupRim = makeMesh('throwing_cup_rim', cupRimGeo, matIron);
    cupRim.position.set(0, cupY + 0.19 * S, -0.11 * S);
    cupRim.rotation.x = -0.25;
    armOffset.add(cupRim);
    cupRimGeo.dispose();

    // Flaming Terracotta Fire Pot seated inside the cup
    const potGeo = makeLatheProfile([
        [0, 0], [L.rPot * 0.65, 0.02 * S], [L.rPot * 1.05, 0.14 * S], [L.rPot * 0.92, 0.28 * S],
        [L.rPot * 0.62, 0.34 * S], [L.rPot * 0.72, 0.38 * S], [0, 0.38 * S]
    ], 14);
    const potMesh = markNamedPart(makeMesh('fire_pot_payload', potGeo, matPot));
    potMesh.position.set(0, cupY + 0.02 * S, -0.07 * S);
    potMesh.rotation.x = -0.25;
    armOffset.add(potMesh);

    const emberGeo = makeSmoothBlob(L.rPot * 0.66, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
    const emberMesh = makeMesh('fire_pot_embers', emberGeo, matFireCore, false);
    emberMesh.position.set(0, cupY + 0.36 * S, -0.15 * S);
    armOffset.add(emberMesh);

    const flameGeo = makeSubdividedSheet(0.28 * S, 0.42 * S, 0.008 * S, { segX: 4, segY: 6, topWidthRatio: 0.22, bottomWidthRatio: 1.0, curveZ: 0.04 * S, centered: false });
    for (let f = 0; f < 3; f++) {
        const fl = makeMesh(`fire_pot_flame_${f + 1}`, flameGeo, matFireFlame, false);
        fl.position.set(0, cupY + 0.34 * S, -0.15 * S);
        fl.rotation.y = (f * Math.PI) / 3;
        fl.receiveShadow = false;
        armOffset.add(fl);
    }

    // Arm underside rope hook
    const hookY = L.armLen * 0.72;
    const hookRingGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 8, 12);
    const hookRing = makeMesh('arm_rope_hook', hookRingGeo, matIron);
    hookRing.position.set(0, hookY, -0.10 * S);
    armOffset.add(hookRing);
    hookRingGeo.dispose();

    // 6. Rear Winch / Windlass & Ratchet Mechanism (gear_pivot under chassis_pivot)
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 0.28 * S, 0.022 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`winch_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matDarkWood);
        cheek.position.set(sgn * L.beamHalfX, L.frameY + 0.24 * S, L.winchZ);
        chassisPivot.add(cheek);
    }
    cheekGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', chassisPivot, [0, L.winchY, L.winchZ], {
        role: 'winch_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const drumHalfW = L.beamHalfX - 0.08 * S;
    const drumGeo = makeLatheProfile([
        [0, -drumHalfW], [L.rDrum, -drumHalfW], [L.rDrum * 1.18, -drumHalfW * 0.75],
        [L.rDrum * 1.24, 0], [L.rDrum * 1.18, drumHalfW * 0.75], [L.rDrum, drumHalfW], [0, drumHalfW]
    ], 14);
    drumGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('winch_rope_drum', drumGeo, matWinchRope)));
    drumGeo.dispose();

    const winchShaftGeo = makeLatheProfile([[0, -(L.beamHalfX + 0.34 * S)], [0.048 * S, -(L.beamHalfX + 0.34 * S)], [0.048 * S, L.beamHalfX + 0.34 * S], [0, L.beamHalfX + 0.34 * S]], 10);
    winchShaftGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('winch_axle_shaft', winchShaftGeo, matGearIron));
    winchShaftGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.44), 0.065 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    const ratchet = markNamedPart(makeMesh('winch_ratchet_gear', ratchetGeo, matGearIron));
    ratchet.position.set(-(L.beamHalfX + 0.14 * S), 0, 0);
    gearPivot.add(ratchet);
    ratchetGeo.dispose();

    const handleGeo = makeRoundedBox(0.045 * S, 0.52 * S, 0.045 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const h1 = makeMesh(`winch_crank_${tag}_a`, handleGeo, matWheelWood);
        h1.position.set(sgn * (L.beamHalfX + 0.26 * S), 0, 0);
        const h2 = makeMesh(`winch_crank_${tag}_b`, handleGeo, matWheelWood);
        h2.position.set(sgn * (L.beamHalfX + 0.26 * S), 0, 0);
        h2.rotation.x = Math.PI * 0.5;
        gearPivot.add(h1, h2);
    }
    handleGeo.dispose();

    const pawl = makeMesh('winch_locking_pawl', makeRoundedBox(0.05 * S, 0.06 * S, 0.24 * S, 0.01 * S, 1, 2.6), matBrass);
    pawl.position.set(-(L.beamHalfX + 0.14 * S), L.winchY + L.rGear + 0.03 * S, L.winchZ + 0.08 * S);
    pawl.rotation.x = 0.28;
    chassisPivot.add(pawl);

    // Dynamic Draw-Rope bridging winch drum to cocked arm hook
    const armHookWorldY = L.skeinY + hookY * Math.cos(L.cockRad) - (-0.10 * S) * Math.sin(L.cockRad);
    const armHookWorldZ = L.skeinZ + hookY * Math.sin(L.cockRad) + (-0.10 * S) * Math.cos(L.cockRad);
    makeStrutBetween('winch_draw_rope', [0, L.winchY + L.rDrum * 0.9, L.winchZ], [0, armHookWorldY, armHookWorldZ], 0.022 * S, matRope, { parent: chassisPivot, embed: 0.02 * S });

    // 7. Structure Toggle: Front Roman Mantlet Shield + Asymmetric Fire Brazier & Spare Ammo Crate
    if (hasShieldAndBrazier) {
        const mantlet = markNamedPart(makeMesh('roman_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.96 * S, 0.10 * S, 0.024 * S, 2, 2.45)), matShield));
        mantlet.position.set(0, L.frameY + 0.56 * S, 1.32 * S);
        mantlet.rotation.x = -0.18;
        chassisPivot.add(mantlet);

        const trimTop = makeMesh('mantlet_trim_top', makeRoundedBox(1.56 * S, 0.08 * S, 0.12 * S, 0.016 * S, 1, 2.6), matIron);
        trimTop.position.set(0, L.frameY + 1.03 * S, 1.24 * S);
        trimTop.rotation.x = -0.18;
        const trimBot = makeMesh('mantlet_trim_bot', makeRoundedBox(1.56 * S, 0.08 * S, 0.12 * S, 0.016 * S, 1, 2.6), matIron);
        trimBot.position.set(0, L.frameY + 0.09 * S, 1.40 * S);
        trimBot.rotation.x = -0.18;
        chassisPivot.add(trimTop, trimBot);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`mantlet_mount_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.beamHalfX, L.frameY + 0.04 * S, 1.12 * S], [sgn * L.beamHalfX, L.frameY + 0.42 * S, 1.32 * S], 0.036 * S, matIron, { parent: chassisPivot, embed: 0.03 * S });
        }

        const crestMat = makeCanvasDecal('mat_roman_crest', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 18;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0.25 * Math.PI, 2.75 * Math.PI); ctx2d.stroke();
            ctx2d.fillStyle = '#E6B84C';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.22);
            ctx2d.lineTo(w * 0.64, h * 0.48);
            ctx2d.lineTo(w * 0.5, h * 0.72);
            ctx2d.lineTo(w * 0.36, h * 0.48);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.font = 'bold 58px serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillText('SPQR', w * 0.5, h * 0.54, w * 0.52);
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
        mountSurfaceDecal('mantlet_legion_crest', mantlet, crestMat, [0.76 * S, 0.76 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: chassisPivot });

        // Asymmetric Left-Rear Fire Brazier (+X side)
        const brazX = L.beamHalfX + 0.30 * S;
        const brazY = L.frameY + 0.46 * S;
        const brazZ = -0.52 * S;
        makeStrutBetween('brazier_bracket_a', [L.beamHalfX, L.frameY + 0.02 * S, brazZ], [brazX, brazY - 0.04 * S, brazZ], 0.028 * S, matIron, { parent: chassisPivot, embed: 0.03 * S });
        makeStrutBetween('brazier_bracket_b', [L.beamHalfX, L.frameY + 0.04 * S, brazZ + 0.16 * S], [brazX, brazY - 0.02 * S, brazZ], 0.022 * S, matIron, { parent: chassisPivot, embed: 0.03 * S });

        const brazBowlGeo = makeLatheProfile([
            [0, -0.04 * S], [0.12 * S, -0.02 * S], [0.18 * S, 0.10 * S], [0.16 * S, 0.12 * S], [0.10 * S, 0.02 * S], [0, 0.01 * S]
        ], 12);
        const brazBowl = markNamedPart(makeMesh('side_fire_brazier', brazBowlGeo, matIron));
        brazBowl.position.set(brazX, brazY, brazZ);
        chassisPivot.add(brazBowl);
        brazBowlGeo.dispose();

        const brazCoals = makeMesh('brazier_coals', emberGeo, matFireCore, false);
        brazCoals.scale.setScalar(0.75);
        brazCoals.position.set(brazX, brazY + 0.11 * S, brazZ);
        const brazFlame = makeMesh('brazier_flame', flameGeo, matFireFlame, false);
        brazFlame.scale.setScalar(0.68);
        brazFlame.position.set(brazX, brazY + 0.10 * S, brazZ);
        brazFlame.receiveShadow = false;
        chassisPivot.add(brazCoals, brazFlame);

        // Asymmetric Right-Rear Spare Fire-Pot Crate (-X deck)
        const crate = markNamedPart(makeMesh('spare_ammo_crate', makeRoundedBox(0.42 * S, 0.24 * S, 0.56 * S, 0.018 * S, 1, 2.5), matWood));
        crate.position.set(-0.24 * S, L.frameY + 0.20 * S, -0.56 * S);
        chassisPivot.add(crate);
        for (const [idx, dz] of [[1, -0.44 * S], [2, -0.68 * S]]) {
            const spPot = makeMesh(`spare_fire_pot_${idx}`, potGeo, matPot);
            spPot.scale.setScalar(0.62);
            spPot.position.set(-0.24 * S, L.frameY + 0.26 * S, dz);
            chassisPivot.add(spPot);
        }
    }

    potGeo.dispose(); emberGeo.dispose(); flameGeo.dispose(); rivetGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('turret_muzzle', armOffset, [0, cupY + 0.22 * S, -0.10 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });
    addSocket('cargo_slot_1', chassisPivot, [0.22 * S, L.frameY + 0.10 * S, -0.56 * S], [0, 0, 0], { accepts: ['projectile', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_onager_chassis', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addCollider({
        name: 'col_onager_arm', type: 'box', parentNode: armOffset,
        center: [0, L.armLen * 0.5, -0.04 * S],
        halfExtents: [0.24 * S, L.armLen * 0.52, 0.24 * S],
        layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}