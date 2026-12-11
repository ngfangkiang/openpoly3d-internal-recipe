// Asset: medieval_field_cannon | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi medieval bronze/iron field cannon on stepped oak twin-cheek carriage with spoked wheels,
// elevating & recoiling lathe barrel, dolphin handles, heraldic plaques, and toggleable ramrod/ammo/linstock kit.

export const meta = {
    id: 'medieval_field_cannon',
    name: 'Medieval Field Cannon',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'artillery_recoil', 'vfx_muzzle'],
    sceneTags: ['cannon', 'artillery', 'siege', 'medieval', 'turret', 'kingdom', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_bronze', options: ['royal_bronze', 'siege_iron', 'gilded_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 2.05, step: 0.1 },
        wheelSpokes: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasAmmoAndTools: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Bronze Cannon', values: { colorway: 'royal_bronze', accentColor: '', barrelLength: 1.65, wheelSpokes: 8, hasAmmoAndTools: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Piece', values: { colorway: 'siege_iron', accentColor: '', barrelLength: 1.35, wheelSpokes: 6, hasAmmoAndTools: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Siege Culverin', values: { colorway: 'gilded_guard', accentColor: '', barrelLength: 2.05, wheelSpokes: 12, hasAmmoAndTools: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ready Battery', values: { colorway: 'royal_bronze', accentColor: '#FF7A18', barrelLength: 1.75, wheelSpokes: 10, hasAmmoAndTools: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long Iron Demi-Cannon', values: { colorway: 'siege_iron', accentColor: '#FF9E2C', barrelLength: 1.95, wheelSpokes: 8, hasAmmoAndTools: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medieval_siege_catapult', 'medieval_stone_watchtower', 'medieval_ammo_wagon', 'medieval_castle_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_bronze', 'siege_iron', 'gilded_guard'], 'royal_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.35, 2.05, 1.65);
    const wheelSpokes = clampInt(options.wheelSpokes, 6, 12, 8);
    const hasAmmoAndTools = options.hasAmmoAndTools !== undefined ? Boolean(options.hasAmmoAndTools) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, wheelSpokes, hasAmmoAndTools, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_bronze: { wood: '#8B5A2F', woodDark: '#5E3A1E', barrel: '#9E7438', iron: '#383F48', brass: '#D8A84E', herald: '#B6323E', ember: '#FF8C24' },
        siege_iron: { wood: '#6E4C32', woodDark: '#47301F', barrel: '#454D58', iron: '#2A3038', brass: '#BFA060', herald: '#2F5FA8', ember: '#FF6B1A' },
        gilded_guard: { wood: '#7D4228', woodDark: '#522918', barrel: '#B5893D', iron: '#343A44', brass: '#E8BD5B', herald: '#2E6E4E', ember: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_bronze;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.55, 2.4),
        rWheel: 0.54 * S,
        wheelThick: 0.092 * S,
        axleZ: 0.36 * S,
        wheelX: 0.46 * S,
        cheekX: 0.24 * S,
        cheekThick: 0.105 * S,
        trunnionY: 0.88 * S,
        trunnionZ: 0.36 * S,
        barrelLen: barrelLength * S,
        rBreech: 0.168 * S,
        rChase: 0.114 * S,
        rMuzzle: 0.146 * S,
        rBore: 0.076 * S,
        rHub: 0.118 * S,
        rBall: 0.072 * S,
        trailEndZ: -1.26 * S,
        frontEndZ: 0.72 * S,
        muzzleZ: barrelLength * 0.56 * S,
        ventZ: -barrelLength * 0.28 * S,
        recoilStroke: 0.22 * S
    });

    const matWood = makeMat('mat_cannon_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matWoodDark = makeMat('mat_cannon_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matWheelWood = makeMat('mat_cannon_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_cannon_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matWheelBrass = makeMat('mat_cannon_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matBarrel = makeMat('mat_cannon_barrel', 'metal_hardware', { color: pal.barrel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_cannon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matRope = makeMat('mat_cannon_rope', 'cloth_accent', { color: '#C8B088', roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matEmber = makeMat('mat_cannon_ember', 'emissive_core', {
        color: emberHex, roughness: 0.18, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32, nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const heraldBadgeMat = makeCanvasDecal('mat_cannon_herald_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.herald, primaryColor: pal.brass, accentColor: '#FFF6E5' });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });

    const breechCrestMat = makeCanvasDecal('mat_cannon_breech_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.barrel, primaryColor: pal.brass, accentColor: pal.herald });
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.42, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_bronze;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_cannon_wood) matByName.mat_cannon_wood.color.set(p.wood);
        if (matByName.mat_cannon_wood_dark) matByName.mat_cannon_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cannon_wheel_wood) matByName.mat_cannon_wheel_wood.color.set(p.wood);
        if (matByName.mat_cannon_wheel_iron) matByName.mat_cannon_wheel_iron.color.set(p.iron);
        if (matByName.mat_cannon_wheel_brass) matByName.mat_cannon_wheel_brass.color.set(p.brass);
        if (matByName.mat_cannon_barrel) matByName.mat_cannon_barrel.color.set(p.barrel);
        if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.iron);
        if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
        if (matByName.mat_cannon_ember) {
            matByName.mat_cannon_ember.color.set(eHex);
            setDayEmissive(matByName.mat_cannon_ember, eHex, 0.32);
            setNightEmissive(matByName.mat_cannon_ember, eHex, 1.65);
        }
    });

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, 0, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const cheekPts = [
        [L.frontEndZ, 0.48 * S],
        [L.frontEndZ, 0.84 * S],
        [0.48 * S, 0.86 * S],
        [0.44 * S, 0.78 * S],
        [0.28 * S, 0.78 * S],
        [0.24 * S, 0.86 * S],
        [0.06 * S, 0.84 * S],
        [0.02 * S, 0.72 * S],
        [-0.32 * S, 0.68 * S],
        [-0.38 * S, 0.56 * S],
        [-0.76 * S, 0.46 * S],
        [L.trailEndZ, 0.24 * S],
        [L.trailEndZ - 0.04 * S, 0.03 * S],
        [-0.84 * S, 0.03 * S],
        [-0.64 * S, 0.19 * S],
        [0.14 * S, 0.45 * S],
        [0.58 * S, 0.45 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.014 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }));
    const cheekL = markNamedPart(makeMesh('carriage_cheek_l', cheekGeo, matWood));
    cheekL.position.set(L.cheekX, 0, 0);
    const cheekR = markNamedPart(makeMesh('carriage_cheek_r', cheekGeo, matWood));
    cheekR.position.set(-L.cheekX, 0, 0);
    turretYaw.add(cheekL, cheekR);
    cheekGeo.dispose();

    const axleBeam = markNamedPart(makeMesh('carriage_axle_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wheelX * 2 + 0.08 * S, 0.16 * S, 0.18 * S, 0.028 * S, 2, L.smooth)), matWoodDark));
    axleBeam.position.set(0, L.rWheel, L.axleZ);
    turretYaw.add(axleBeam);

    const strapGeo = makeRoundedBox(0.055 * S, 0.19 * S, 0.21 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const band = makeMesh(`axle_iron_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        band.position.set(sgn * L.cheekX, L.rWheel + 0.01 * S, L.axleZ);
        turretYaw.add(band);
    }
    strapGeo.dispose();

    const breastTransom = markNamedPart(makeMesh('carriage_breast_transom', bakeConvexEdgeHighlight(makeRoundedBox(L.cheekX * 2 - 0.04 * S, 0.26 * S, 0.16 * S, 0.022 * S, 2, L.smooth)), matWoodDark));
    breastTransom.position.set(0, 0.62 * S, L.frontEndZ - 0.10 * S);
    const breechTransom = makeMesh('carriage_breech_transom', bakeConvexEdgeHighlight(makeRoundedBox(L.cheekX * 2 - 0.04 * S, 0.14 * S, 0.34 * S, 0.02 * S, 2, L.smooth)), matWoodDark);
    breechTransom.position.set(0, 0.56 * S, -0.14 * S);
    const trailTransom = markNamedPart(makeMesh('carriage_trail_transom', bakeConvexEdgeHighlight(makeRoundedBox(L.cheekX * 2 - 0.04 * S, 0.14 * S, 0.42 * S, 0.022 * S, 2, L.smooth)), matWoodDark));
    trailTransom.position.set(0, 0.15 * S, -0.96 * S);
    trailTransom.rotation.x = 0.22;
    turretYaw.add(breastTransom, breechTransom, trailTransom);

    const breastPlaque = makeMesh('carriage_herald_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.045 * S, 0.012 * S, 2, L.smooth)), matBrass);
    breastPlaque.position.set(0, 0.62 * S, L.frontEndZ - 0.01 * S);
    turretYaw.add(breastPlaque);
    mountSurfaceDecal('cannon_front_crest', breastPlaque, heraldBadgeMat, [0.22 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: turretYaw });

    const quoinPts = [[-0.16 * S, 0], [0.16 * S, 0], [-0.16 * S, 0.13 * S]];
    const quoinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quoinPts, 0.24 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const quoin = markNamedPart(makeMesh('elevation_quoin', quoinGeo, matWood));
    quoin.position.set(0, 0.62 * S, -0.14 * S);
    turretYaw.add(quoin);
    quoinGeo.dispose();

    const quoinHandleGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.07 * S], [0.036 * S, 0.095 * S], [0.026 * S, 0.12 * S], [0, 0.12 * S]], 10);
    quoinHandleGeo.rotateX(-Math.PI * 0.5);
    const quoinHandle = makeMesh('elevation_quoin_handle', quoinHandleGeo, matBrass);
    quoinHandle.position.set(0, 0.685 * S, -0.29 * S);
    turretYaw.add(quoinHandle);
    quoinHandleGeo.dispose();

    const trailSpade = markNamedPart(makeMesh('carriage_trail_spade', bakeConvexEdgeHighlight(makeRoundedBox(L.cheekX * 2 + 0.14 * S, 0.06 * S, 0.24 * S, 0.014 * S, 2, L.smooth)), matIron));
    trailSpade.position.set(0, 0.03 * S, L.trailEndZ + 0.08 * S);
    turretYaw.add(trailSpade);

    const towBracket = makeMesh('carriage_tow_bracket', makeRoundedBox(0.14 * S, 0.09 * S, 0.09 * S, 0.016 * S, 1, 2.5), matIron);
    towBracket.position.set(0, 0.14 * S, L.trailEndZ - 0.02 * S);
    const towRingGeo = new THREE.TorusGeometry(0.068 * S, 0.016 * S, 8, 16);
    towRingGeo.rotateX(Math.PI * 0.42);
    const towRing = markNamedPart(makeMesh('carriage_tow_ring', towRingGeo, matIron));
    towRing.position.set(0, 0.13 * S, L.trailEndZ - 0.09 * S);
    turretYaw.add(towBracket, towRing);
    towRingGeo.dispose();

    const capSquareGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.024 * S, 0.065 * S, 0.22 * S, 0.014 * S, 2, L.smooth));
    const boltHeadGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`trunnion_capsquare_${tag}`, capSquareGeo, matIron);
        cap.position.set(sgn * L.cheekX, L.trunnionY + 0.062 * S, L.trunnionZ);
        turretYaw.add(cap);
        for (const [bi, bz, by] of [[1, 0.62 * S, 0.72 * S], [2, -0.14 * S, 0.56 * S], [3, -0.92 * S, 0.22 * S]]) {
            const bolt = makeMesh(`cheek_rivet_${tag}_${bi}`, boltHeadGeo, matBrass);
            bolt.position.set(sgn * (L.cheekX + L.cheekThick * 0.52), by, bz);
            turretYaw.add(bolt);
        }
    }
    capSquareGeo.dispose();
    boltHeadGeo.dispose();

    const tireProfile = [
        [L.rWheel - 0.030 * S, -L.wheelThick * 0.5],
        [L.rWheel, -L.wheelThick * 0.44],
        [L.rWheel, L.wheelThick * 0.44],
        [L.rWheel - 0.030 * S, L.wheelThick * 0.5],
        [L.rWheel - 0.030 * S, -L.wheelThick * 0.5]
    ];
    const tireGeo = makeLatheProfile(tireProfile, 24);
    tireGeo.rotateZ(Math.PI * 0.5);

    const felloeProfile = [
        [L.rWheel - 0.112 * S, -L.wheelThick * 0.42],
        [L.rWheel - 0.024 * S, -L.wheelThick * 0.42],
        [L.rWheel - 0.024 * S, L.wheelThick * 0.42],
        [L.rWheel - 0.112 * S, L.wheelThick * 0.42],
        [L.rWheel - 0.112 * S, -L.wheelThick * 0.42]
    ];
    const felloeGeo = makeLatheProfile(felloeProfile, 24);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubProfile = [
        [0, -0.105 * S], [0.075 * S, -0.105 * S], [0.095 * S, -0.065 * S],
        [L.rHub, -0.025 * S], [L.rHub, 0.025 * S],
        [0.092 * S, 0.075 * S], [0.072 * S, 0.105 * S], [0, 0.105 * S]
    ];
    const hubGeo = makeLatheProfile(hubProfile, 16);
    hubGeo.rotateZ(Math.PI * 0.5);

    const hubCapProfile = [[0, 0], [0.064 * S, 0], [0.056 * S, 0.032 * S], [0.032 * S, 0.048 * S], [0, 0.052 * S]];
    const hubCapGeo = makeLatheProfile(hubCapProfile, 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const spokeLen = L.rWheel - 0.112 * S - L.rHub + 0.055 * S;
    const spokeMidR = L.rHub - 0.02 * S + spokeLen * 0.5;
    const spokeGeo = makeRoundedBox(0.044 * S, spokeLen, 0.048 * S, 0.012 * S, 1, 2.5);
    const linchGeo = makeRoundedBox(0.022 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5);

    const wheelPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, turretYaw, [sgn * L.wheelX, L.rWheel, L.axleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wheelPivots[tag] = wPivot;
        wPivot.add(makeMesh(`wheel_tire_${tag}`, tireGeo, matWheelIron));
        wPivot.add(makeMesh(`wheel_felloe_${tag}`, felloeGeo, matWheelWood));
        wPivot.add(makeMesh(`wheel_hub_${tag}`, hubGeo, matWheelWood));

        const cap = makeMesh(`wheel_hubcap_${tag}`, hubCapGeo, matWheelBrass);
        cap.position.set(sgn * 0.095 * S, 0, 0);
        if (sgn < 0) cap.rotation.y = Math.PI;
        wPivot.add(cap);

        const pin = makeMesh(`wheel_linchpin_${tag}`, linchGeo, matWheelIron);
        pin.position.set(sgn * 0.118 * S, 0, 0);
        wPivot.add(pin);

        for (let si = 0; si < wheelSpokes; si++) {
            const ang = (si / wheelSpokes) * Math.PI * 2;
            const sp = makeMesh(`wheel_spoke_${tag}_${si + 1}`, spokeGeo, matWheelWood);
            sp.position.set(0, Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR);
            sp.rotation.x = ang;
            wPivot.add(sp);
        }
    }
    tireGeo.dispose(); felloeGeo.dispose(); hubGeo.dispose(); hubCapGeo.dispose(); spokeGeo.dispose(); linchGeo.dispose();

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 10] }
    }));

    const trunnionGeo = makeLatheProfile([[0, -0.30 * S], [0.048 * S, -0.30 * S], [0.048 * S, 0.30 * S], [0, 0.30 * S]], 12);
    trunnionGeo.rotateZ(Math.PI * 0.5);
    const trunnionPin = markNamedPart(makeMesh('cannon_trunnion_axle', trunnionGeo, matBarrel));
    barrelPitch.add(trunnionPin);
    trunnionGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, -1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const barrelOffset = makeOffsetGroup(recoilPivot, 'barrel_offset', { rot: [-0.075, 0, 0] });

    const bl = L.barrelLen;
    const barrelProfile = [
        [0, -0.44 * bl],
        [0.048 * S, -0.43 * bl],
        [0.068 * S, -0.405 * bl],
        [0.042 * S, -0.375 * bl],
        [0.056 * S, -0.355 * bl],
        [L.rBreech * 0.86, -0.34 * bl],
        [L.rBreech, -0.31 * bl],
        [L.rBreech * 0.96, -0.06 * bl],
        [L.rBreech * 0.90, -0.04 * bl],
        [L.rBreech * 0.85, 0.22 * bl],
        [L.rBreech * 0.78, 0.24 * bl],
        [L.rChase, 0.47 * bl],
        [L.rChase * 1.08, 0.50 * bl],
        [L.rMuzzle, 0.53 * bl],
        [L.rMuzzle * 0.92, 0.556 * bl],
        [L.rBore, 0.56 * bl],
        [L.rBore, 0.32 * bl],
        [0, 0.32 * bl]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 24);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('cannon_barrel_tube', barrelGeo, matBarrel));
    barrelOffset.add(barrelMesh);
    barrelGeo.dispose();

    for (const [ri, zFrac, rad] of [
        [1, -0.315, L.rBreech + 0.009 * S],
        [2, -0.05, L.rBreech * 0.94 + 0.009 * S],
        [3, 0.23, L.rBreech * 0.83 + 0.009 * S],
        [4, 0.495, L.rChase * 1.06 + 0.008 * S]
    ]) {
        const ringGeo = new THREE.TorusGeometry(rad, 0.015 * S, 8, 20);
        const ring = makeMesh(`barrel_astragal_ring_${ri}`, ringGeo, matBrass);
        ring.position.set(0, 0, zFrac * bl);
        barrelOffset.add(ring);
        ringGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const handlePts = [
            [sgn * 0.058 * S, L.rBreech * 0.80, -0.02 * bl],
            [sgn * 0.064 * S, L.rBreech * 1.18, 0.04 * bl],
            [sgn * 0.064 * S, L.rBreech * 1.14, 0.12 * bl],
            [sgn * 0.055 * S, L.rBreech * 0.76, 0.16 * bl]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.016 * S, 0.019 * S, 0.018 * S, 0.015 * S], 12, 8);
        barrelOffset.add(makeMesh(`barrel_dolphin_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
        handleGeo.dispose();
    }

    const sightBead = makeMesh('barrel_front_sight', makeRoundedBox(0.024 * S, 0.036 * S, 0.042 * S, 0.006 * S, 1, 2.5), matBrass);
    sightBead.position.set(0, L.rMuzzle + 0.010 * S, 0.53 * bl);
    barrelOffset.add(sightBead);

    const crestBossGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.022 * S], [0, 0.022 * S]], 16);
    const crestBoss = makeMesh('barrel_breech_crest_boss', crestBossGeo, matBrass);
    crestBoss.position.set(0, L.rBreech * 0.94, -0.18 * bl);
    barrelOffset.add(crestBoss);
    crestBossGeo.dispose();
    mountSurfaceDecal('barrel_breech_emblem', crestBoss, breechCrestMat, [0.12 * S, 0.12 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: barrelOffset });

    const ventPan = makeMesh('barrel_vent_pan', makeRoundedBox(0.062 * S, 0.028 * S, 0.076 * S, 0.008 * S, 1, 2.5), matIron);
    ventPan.position.set(0, L.rBreech * 0.95, L.ventZ);
    const fuseCordGeo = makeTaperedTube([
        [0, L.rBreech * 0.96, L.ventZ],
        [0.022 * S, L.rBreech + 0.048 * S, L.ventZ - 0.028 * S],
        [0.048 * S, L.rBreech + 0.072 * S, L.ventZ - 0.056 * S]
    ], [0.010 * S, 0.009 * S, 0.008 * S], 8, 6);
    const fuseCord = makeMesh('barrel_fuse_cord', fuseCordGeo, matRope);
    const fuseEmber = makeMesh('barrel_fuse_ember', new THREE.SphereGeometry(0.020 * S, 8, 8), matEmber, false);
    fuseEmber.position.set(0.048 * S, L.rBreech + 0.072 * S, L.ventZ - 0.056 * S);
    barrelOffset.add(ventPan, fuseCord, fuseEmber);
    fuseCordGeo.dispose();

    if (hasAmmoAndTools) {
        const ammoTray = markNamedPart(makeMesh('trail_ammo_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.048 * S, 0.34 * S, 0.012 * S, 2, L.smooth)), matWood));
        ammoTray.position.set(-0.02 * S, 0.22 * S, -0.88 * S);
        ammoTray.rotation.x = 0.22;
        turretYaw.add(ammoTray);

        const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
        const ballOffsets = [
            [-0.08 * S, 0.29 * S, -0.82 * S],
            [0.07 * S, 0.29 * S, -0.82 * S],
            [-0.01 * S, 0.26 * S, -0.95 * S],
            [-0.01 * S, 0.39 * S, -0.86 * S]
        ];
        for (const [bi, bp] of ballOffsets.entries()) {
            const ball = makeMesh(`cannonball_${bi + 1}`, ballGeo, matIron);
            ball.position.set(bp[0], bp[1], bp[2]);
            turretYaw.add(ball);
        }
        ballGeo.dispose();

        const kegProfile = [
            [0, -0.14 * S], [0.082 * S, -0.14 * S], [0.105 * S, -0.06 * S],
            [0.112 * S, 0], [0.105 * S, 0.06 * S], [0.082 * S, 0.14 * S], [0, 0.14 * S]
        ];
        const kegGeo = makeLatheProfile(kegProfile, 14);
        const powderKeg = markNamedPart(makeMesh('trail_powder_keg', kegGeo, matWoodDark));
        powderKeg.position.set(-0.14 * S, 0.36 * S, -0.52 * S);
        powderKeg.rotation.set(0.18, 0.2, 0.12);
        turretYaw.add(powderKeg);
        kegGeo.dispose();

        const hoopGeo = new THREE.TorusGeometry(0.104 * S, 0.010 * S, 6, 14);
        hoopGeo.rotateX(Math.PI * 0.5);
        for (const [hi, hy] of [[1, -0.065 * S], [2, 0.065 * S]]) {
            const hoop = makeMesh(`powder_keg_hoop_${hi}`, hoopGeo, matBrass);
            hoop.position.set(-0.14 * S, 0.36 * S + hy, -0.52 * S);
            hoop.rotation.set(0.18, 0.2, 0.12);
            turretYaw.add(hoop);
        }
        hoopGeo.dispose();

        const hookGeo = makeRoundedBox(0.055 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.5);
        for (const [hi, hz, hy] of [[1, -0.26 * S, 0.56 * S], [2, -0.82 * S, 0.34 * S]]) {
            const hookL = makeMesh(`tool_hook_l_${hi}`, hookGeo, matIron);
            hookL.position.set(L.cheekX + 0.072 * S, hy, hz);
            turretYaw.add(hookL);
        }
        const hookR = makeMesh('tool_hook_r_1', hookGeo, matIron);
        hookR.position.set(-(L.cheekX + 0.072 * S), 0.44 * S, -0.54 * S);
        turretYaw.add(hookR);
        hookGeo.dispose();

        makeStrutBetween('cannon_ramrod_shaft', [L.cheekX + 0.095 * S, 0.62 * S, -0.08 * S], [L.cheekX + 0.095 * S, 0.28 * S, -1.16 * S], 0.016 * S, matWoodDark, { parent: turretYaw, embed: 0.01 * S });
        const ramHeadGeo = makeLatheProfile([[0, -0.05 * S], [0.044 * S, -0.05 * S], [0.044 * S, 0.05 * S], [0, 0.05 * S]], 12);
        ramHeadGeo.rotateX(Math.PI * 0.5);
        const ramHead = markNamedPart(makeMesh('cannon_ramrod_head', ramHeadGeo, matWood));
        ramHead.position.set(L.cheekX + 0.095 * S, 0.63 * S, -0.05 * S);
        ramHead.rotation.x = 0.30;
        const spongeHead = makeMesh('cannon_sponge_head', ramHeadGeo, matRope);
        spongeHead.position.set(L.cheekX + 0.095 * S, 0.26 * S, -1.18 * S);
        spongeHead.rotation.x = 0.30;
        turretYaw.add(ramHead, spongeHead);
        ramHeadGeo.dispose();

        makeStrutBetween('linstock_staff', [-(L.cheekX + 0.095 * S), 0.22 * S, -0.96 * S], [-(L.cheekX + 0.095 * S), 0.88 * S, -0.34 * S], 0.015 * S, matWoodDark, { parent: turretYaw, embed: 0.01 * S });
        const linstockTip = markNamedPart(makeMesh('linstock_ember_tip', new THREE.SphereGeometry(0.026 * S, 8, 8), matEmber, false));
        linstockTip.position.set(-(L.cheekX + 0.095 * S), 0.90 * S, -0.32 * S);
        turretYaw.add(linstockTip);
    }

    addSocket('turret_muzzle', barrelOffset, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_fuse', barrelOffset, [0.048 * S, L.rBreech + 0.072 * S, L.ventZ - 0.056 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('tow_hitch', turretYaw, [0, 0.13 * S, L.trailEndZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider([cheekL, cheekR, axleBeam, wheelPivots.l, wheelPivots.r], { name: 'col_cannon_carriage', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelMesh, { name: 'col_cannon_barrel', type: 'capsule', axis: 'z', parentNode: barrelOffset, layer: 'mechanism' });
    addAutoCollider([trailTransom, trailSpade], { name: 'col_cannon_trail', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}