// Asset: shakuhachi | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional Japanese 1.8-shaku madake bamboo Shakuhachi flute on a lacquered display stand with sliding accessory drawer.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'shakuhachi',
    name: 'Shakuhachi Bamboo Flute & Display Stand',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument_display', 'openable_drawer', 'surface_placement'],
    sceneTags: ['shakuhachi', 'flute', 'bamboo', 'music', 'japanese', 'instrument', 'stand', 'vinyl_chibi'],
    region: ['japan', 'east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_madake', options: ['aged_madake', 'urushi_vermilion', 'kuro_bamboo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.72, max: 1.04, step: 0.08 },
        hasCeremonialKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Madake Classic', values: { colorway: 'aged_madake', accentColor: '', fluteLength: 0.86, hasCeremonialKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 1.6 Shaku', values: { colorway: 'kuro_bamboo', accentColor: '', fluteLength: 0.72, hasCeremonialKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bass 2.1 Shaku', values: { colorway: 'urushi_vermilion', accentColor: '', fluteLength: 1.04, hasCeremonialKit: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Gallery Glow', values: { colorway: 'aged_madake', accentColor: '#FF9E2C', fluteLength: 0.94, hasCeremonialKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Bamboo Stand', values: { colorway: 'urushi_vermilion', accentColor: '#FFB84D', fluteLength: 0.86, hasCeremonialKit: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['koto_floor_harp', 'taiko_concert_drum', 'shamisen_display_stand', 'japanese_music_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, makeSkinnedTube,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_madake', 'urushi_vermilion', 'kuro_bamboo'], 'aged_madake');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteLength = clamp(options.fluteLength, 0.72, 1.04, 0.86);
    const hasCeremonialKit = options.hasCeremonialKit !== undefined ? Boolean(options.hasCeremonialKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fluteLength, hasCeremonialKit, openAmount, nightMode, scale: S });

    const PALETTES = {
        aged_madake: { bamboo: '#C89858', lacquer: '#261B18', rattan: '#4E301D', velvet: '#9E2A32', brass: '#D4A24C', ivory: '#F1E7D2', bore: '#3D1010', glow: '#FF9E2C' },
        urushi_vermilion: { bamboo: '#B97E42', lacquer: '#78221E', rattan: '#2B1B18', velvet: '#274666', brass: '#E0B866', ivory: '#F5EDE0', bore: '#240B0B', glow: '#FFB84D' },
        kuro_bamboo: { bamboo: '#523C2D', lacquer: '#1F232B', rattan: '#382B24', velvet: '#B84038', brass: '#C4CDD6', ivory: '#ECE4D4', bore: '#4C1414', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_madake;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const fluteL = fluteLength * S;
    const footH = 0.028 * S;
    const plinthH = 0.135 * S;
    const deckH = 0.028 * S;
    const plinthTopY = footH + plinthH - 0.008 * S;
    const deckTopY = plinthTopY + deckH - 0.006 * S;
    const pillarSpanX = fluteL * 0.27;
    const fluteTiltRad = 0.075;
    const fluteMidY = deckTopY + 0.255 * S;

    const L = strictLayout({
        S,
        fluteL,
        rShaft: 0.023 * S,
        rMouth: 0.022 * S,
        rBore: 0.014 * S,
        rBell: 0.041 * S,
        rBellBore: 0.018 * S,
        rHole: 0.0072 * S,
        footH,
        plinthW: fluteL * 0.78,
        plinthH,
        plinthD: 0.34 * S,
        deckH,
        plinthTopY,
        deckTopY,
        drawerW: fluteL * 0.42,
        drawerH: 0.088 * S,
        drawerD: 0.24 * S,
        drawerY: footH + plinthH * 0.48 - 0.004 * S,
        drawerStroke: 0.16 * S,
        pillarSpanX,
        pillarW: 0.044 * S,
        pillarD: 0.064 * S,
        fluteZ: -0.015 * S,
        fluteMidY,
        fluteTiltRad
    });

    const matBamboo = makeMat('mat_shakuhachi_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.44, metalness: 0.02, hdrClearcoat: 0.35, microKind: 'wood'
    });
    const matLacquer = makeMat('mat_stand_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.72
    });
    const matRattan = makeMat('mat_rattan_binding', 'secondary_trim', {
        color: pal.rattan, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_utaguchi_ivory', 'organic_skin', {
        color: pal.ivory, roughness: 0.30, metalness: 0.02
    });
    const matBore = makeMat('mat_urushi_bore', 'secondary_trim', {
        color: pal.bore, roughness: 0.22, metalness: 0.04
    });
    const matGlow = makeMat('mat_gallery_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_madake;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shakuhachi_bamboo) matByName.mat_shakuhachi_bamboo.color.set(p.bamboo);
        if (matByName.mat_stand_lacquer) matByName.mat_stand_lacquer.color.set(p.lacquer);
        if (matByName.mat_rattan_binding) matByName.mat_rattan_binding.color.set(p.rattan);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_utaguchi_ivory) matByName.mat_utaguchi_ivory.color.set(p.ivory);
        if (matByName.mat_urushi_bore) matByName.mat_urushi_bore.color.set(p.bore);
        if (matByName.mat_gallery_glow) {
            matByName.mat_gallery_glow.color.set(g);
            setDayEmissive(matByName.mat_gallery_glow, g, 0.20);
            setNightEmissive(matByName.mat_gallery_glow, g, 1.45);
        }
    });

    const standGroup = makeGroup('display_stand_group');
    animGroup.add(standGroup);

    const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.082 * S, 0.008 * S, 2, roleProfile.smoothness);
    const footShoeGeo = makeRoundedBox(0.094 * S, 0.011 * S, 0.088 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.plinthW * 0.41);
            const fz = sz * (L.plinthD * 0.37);
            const foot = makeMesh(`stand_foot_${tag}`, footGeo, matLacquer);
            foot.position.set(fx, L.footH * 0.5, fz);
            const shoe = makeMesh(`stand_foot_brass_${tag}`, footShoeGeo, matBrass);
            shoe.position.set(fx, 0.006 * S, fz);
            standGroup.add(foot, shoe);
        }
    }
    footGeo.dispose();
    footShoeGeo.dispose();

    const plinthBody = markNamedPart(makeMesh(
        'stand_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, roleProfile.smoothness),
        matLacquer
    ));
    plinthBody.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
    standGroup.add(plinthBody);

    const plinthDeck = markNamedPart(makeMesh(
        'stand_plinth_deck',
        makeRoundedBox(L.plinthW - 0.036 * S, L.deckH, L.plinthD - 0.032 * S, 0.010 * S, 2, roleProfile.smoothness),
        matLacquer
    ));
    plinthDeck.position.set(0, L.plinthTopY + L.deckH * 0.5 - 0.006 * S, 0);
    standGroup.add(plinthDeck);

    const rearPanel = makeMesh(
        'stand_rear_recess_panel',
        makeRecessedPanel(L.plinthW * 0.72, L.plinthH * 0.62, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S),
        matLacquer
    );
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, -L.plinthD * 0.5 + 0.005 * S);
    standGroup.add(rearPanel);

    const bracketGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rearBrk = makeMesh(`stand_rear_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
        rearBrk.position.set(sx * (L.plinthW * 0.44), L.footH + L.plinthH * 0.5 - 0.008 * S, -L.plinthD * 0.5 - 0.002 * S);
        standGroup.add(rearBrk);
    }
    bracketGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerY, L.plinthD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'stand_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matLacquer
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh('stand_drawer_velvet_liner', makeRoundedBox(L.drawerW - 0.044 * S, 0.010 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.4), matVelvet);
    drawerLiner.position.set(0, -L.drawerH * 0.22, -L.drawerD * 0.5);
    const drawerFront = makeMesh('stand_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matLacquer);
    drawerFront.position.set(0, 0, 0.008 * S);
    const pullPlate = makeMesh('stand_drawer_escutcheon', makeRoundedBox(0.068 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.5), matBrass);
    pullPlate.position.set(0, 0, 0.020 * S);
    const pullRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 7, 16);
    const pullRing = makeMesh('stand_drawer_ring_pull', pullRingGeo, matBrass);
    pullRing.position.set(0, -0.008 * S, 0.028 * S);
    pullRing.rotation.x = 0.28;
    pullRingGeo.dispose();

    const clothRollGeo = makeLatheProfile([[0, -0.055 * S], [0.016 * S, -0.055 * S], [0.018 * S, 0], [0.016 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const clothRoll = makeMesh('drawer_tsuyu_cloth', clothRollGeo, matVelvet);
    clothRoll.rotation.z = Math.PI * 0.5;
    clothRoll.position.set(-0.04 * S, -L.drawerH * 0.02, -L.drawerD * 0.52);
    clothRollGeo.dispose();
    const bobGeo = makeLatheProfile([[0, 0], [0.008 * S, 0.008 * S], [0.011 * S, 0.024 * S], [0.005 * S, 0.042 * S], [0, 0.044 * S]], 8);
    const plumbBob = makeMesh('drawer_cleaning_weight', bobGeo, matBrass);
    plumbBob.rotation.z = Math.PI * 0.5;
    plumbBob.position.set(0.065 * S, -L.drawerH * 0.05, -L.drawerD * 0.46);
    bobGeo.dispose();
    drawerOff.add(drawerBox, drawerLiner, drawerFront, pullPlate, pullRing, clothRoll, plumbBob);

    const plaqueBase = markNamedPart(makeMesh('stand_plaque_riser', makeRoundedBox(0.21 * S, 0.064 * S, 0.036 * S, 0.008 * S, 2, 2.5), matBrass));
    plaqueBase.position.set(0, L.deckTopY + 0.026 * S, L.plinthD * 0.30);
    standGroup.add(plaqueBase);

    const matPlaque = makeCanvasDecal('mat_shakuhachi_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1410';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F5E6C4';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SHAKUHACHI', w * 0.5, h * 0.48, w - 56);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('1.8 SHAKU · MADAKE BAMBOO', w * 0.5, h * 0.78, w - 56);
    }, {
        width: 512, height: 160,
        dayEmissive: '#D4A24C', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('stand_plaque_decal', plaqueBase, matPlaque, [0.185 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: standGroup
    });

    const evalFluteCenterY = (x) => L.fluteMidY - Math.tan(L.fluteTiltRad) * x;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarSpanX;
        const cradleY = evalFluteCenterY(px) - L.rShaft * 0.86;
        const pH = cradleY - L.deckTopY + 0.028 * S;
        const hw = L.pillarW * 0.5;
        const pillarPts = [
            [-hw * 1.28, 0],
            [hw * 1.28, 0],
            [hw * 1.05, pH * 0.25],
            [hw * 0.88, pH * 0.86],
            [hw * 1.18, pH + 0.016 * S],
            [hw * 0.52, pH + 0.016 * S],
            [hw * 0.34, pH - 0.014 * S],
            [-hw * 0.34, pH - 0.014 * S],
            [-hw * 0.52, pH + 0.016 * S],
            [-hw * 1.18, pH + 0.016 * S],
            [-hw * 0.88, pH * 0.86],
            [-hw * 1.05, pH * 0.25]
        ];
        const pillarGeo = makeBeveledExtrude(pillarPts, L.pillarD, 0.006 * S, { axis: 'z', bevelSegments: 2 });
        const pillar = markNamedPart(makeMesh(`stand_pillar_${tag}`, pillarGeo, matLacquer));
        pillar.position.set(px, L.deckTopY - 0.010 * S, L.fluteZ);
        pillarGeo.dispose();

        const padGeo = makeRoundedBox(L.pillarW * 1.15, 0.016 * S, L.pillarD * 0.88, 0.005 * S, 2, 2.4);
        const pad = makeMesh(`stand_cradle_pad_${tag}`, padGeo, matVelvet);
        pad.position.set(px, cradleY - 0.002 * S, L.fluteZ);
        padGeo.dispose();

        const collarGeo = makeRoundedBox(L.pillarW * 1.48, 0.020 * S, L.pillarD * 1.24, 0.005 * S, 1, 2.5);
        const baseCollar = makeMesh(`stand_pillar_collar_${tag}`, collarGeo, matBrass);
        baseCollar.position.set(px, L.deckTopY + 0.006 * S, L.fluteZ);
        collarGeo.dispose();

        standGroup.add(pillar, pad, baseCollar);
    }

    const stretcherY = L.deckTopY + 0.078 * S;
    const stretcher = markNamedPart(makeMesh(
        'stand_center_stretcher',
        makeRoundedBox(L.pillarSpanX * 2 + 0.02 * S, 0.032 * S, 0.036 * S, 0.006 * S, 2, 2.5),
        matLacquer
    ));
    stretcher.position.set(0, stretcherY, L.fluteZ);
    const stretcherBand = makeMesh('stand_stretcher_brass', makeRoundedBox(0.054 * S, 0.036 * S, 0.040 * S, 0.005 * S, 1, 2.5), matBrass);
    stretcherBand.position.set(0, stretcherY, L.fluteZ);
    standGroup.add(stretcher, stretcherBand);

    const fluteGroup = makeGroup('shakuhachi_flute_group');
    fluteGroup.position.set(0, L.fluteMidY, L.fluteZ);
    fluteGroup.rotation.z = -L.fluteTiltRad;
    animGroup.add(fluteGroup);

    const halfFL = L.fluteL * 0.5;
    const nodeFracs = [-0.42, -0.26, -0.09, 0.07, 0.21, 0.33, 0.43];
    const shaftPairs = [
        [0, -halfFL + 0.024 * S],
        [L.rBore, -halfFL + 0.024 * S],
        [L.rBore, -halfFL],
        [L.rMouth, -halfFL],
        [L.rMouth * 1.02, -halfFL + 0.018 * S]
    ];

    for (let i = 0; i < nodeFracs.length; i++) {
        const yN = nodeFracs[i] * L.fluteL;
        const u = (nodeFracs[i] + 0.5);
        const rBase = L.rMouth + (L.rShaft - L.rMouth) * Math.min(1, u * 1.2) + (u > 0.72 ? Math.pow((u - 0.72) / 0.28, 1.8) * (L.rBell - L.rShaft) : 0);
        const rBump = rBase + (i >= 5 ? 0.0055 : 0.0042) * S;
        shaftPairs.push([rBase * 0.99, yN - 0.012 * S]);
        shaftPairs.push([rBump, yN - 0.004 * S]);
        shaftPairs.push([rBase * 1.005, yN]);
        shaftPairs.push([rBump * 0.995, yN + 0.004 * S]);
        shaftPairs.push([rBase * 0.99, yN + 0.012 * S]);
    }

    shaftPairs.push(
        [L.rBell * 0.96, halfFL - 0.026 * S],
        [L.rBell, halfFL - 0.006 * S],
        [L.rBell * 0.96, halfFL],
        [L.rBellBore, halfFL],
        [L.rBellBore, halfFL - 0.032 * S],
        [0, halfFL - 0.032 * S]
    );

    const bambooGeo = makeLatheProfile(shaftPairs, 20);
    const bambooBody = markNamedPart(makeMesh('shakuhachi_bamboo_body', bambooGeo, matBamboo));
    bambooBody.rotation.z = -Math.PI * 0.5;
    fluteGroup.add(bambooBody);
    bambooGeo.dispose();

    const mouthBoreGeo = new THREE.CylinderGeometry(L.rBore * 0.96, L.rBore * 0.96, 0.016 * S, 12);
    const mouthBore = makeMesh('shakuhachi_mouth_bore', mouthBoreGeo, matBore, false);
    mouthBore.rotation.z = -Math.PI * 0.5;
    mouthBore.position.set(-halfFL + 0.014 * S, 0, 0);
    const bellBoreGeo = new THREE.CylinderGeometry(L.rBellBore * 0.96, L.rBellBore * 0.96, 0.022 * S, 12);
    const bellBore = makeMesh('shakuhachi_bell_bore', bellBoreGeo, matBore, false);
    bellBore.rotation.z = -Math.PI * 0.5;
    bellBore.position.set(halfFL - 0.018 * S, 0, 0);
    fluteGroup.add(mouthBore, bellBore);
    mouthBoreGeo.dispose();
    bellBoreGeo.dispose();

    const inlayPts = [
        [-0.012 * S, -0.009 * S],
        [0.012 * S, -0.009 * S],
        [0.008 * S, 0.010 * S],
        [-0.008 * S, 0.010 * S]
    ];
    const utaguchiGeo = makeBeveledExtrude(inlayPts, 0.007 * S, 0.0018 * S, { axis: 'z', bevelSegments: 2 });
    const utaguchiInlay = markNamedPart(makeMesh('shakuhachi_utaguchi_inlay', utaguchiGeo, matIvory));
    utaguchiInlay.position.set(-halfFL + 0.009 * S, 0, L.rMouth * 0.88);
    utaguchiInlay.rotation.y = 0.24;
    fluteGroup.add(utaguchiInlay);
    utaguchiGeo.dispose();

    const jointFerruleGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rShaft + 0.0038 * S, -0.018 * S],
        [L.rShaft + 0.0046 * S, 0], [L.rShaft + 0.0038 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const nakatsugiRing = markNamedPart(makeMesh('shakuhachi_nakatsugi_joint', jointFerruleGeo, matBrass));
    nakatsugiRing.rotation.z = -Math.PI * 0.5;
    nakatsugiRing.position.set(-0.04 * L.fluteL, 0, 0);
    fluteGroup.add(nakatsugiRing);
    jointFerruleGeo.dispose();

    const wrapFracs = [-0.34, -0.09, 0.28];
    const wrapGeo = makeLatheProfile([
        [0, -0.013 * S], [L.rShaft + 0.0036 * S, -0.013 * S],
        [L.rShaft + 0.0044 * S, -0.005 * S], [L.rShaft + 0.0038 * S, 0],
        [L.rShaft + 0.0044 * S, 0.005 * S], [L.rShaft + 0.0036 * S, 0.013 * S], [0, 0.013 * S]
    ], 16);
    for (let i = 0; i < wrapFracs.length; i++) {
        const wrap = makeMesh(`shakuhachi_tomaki_wrap_${i + 1}`, wrapGeo, matRattan);
        wrap.rotation.z = -Math.PI * 0.5;
        wrap.position.set(wrapFracs[i] * L.fluteL, 0, 0);
        if (i === 2) wrap.scale.set(1.16, 1.0, 1.16);
        fluteGroup.add(wrap);
    }
    wrapGeo.dispose();

    const holeRimGeo = new THREE.TorusGeometry(L.rHole * 1.18, 0.0024 * S, 6, 14);
    const holePlugGeo = new THREE.CylinderGeometry(L.rHole * 1.02, L.rHole * 0.96, 0.006 * S, 12);
    const frontHoleFracs = [-0.18, -0.06, 0.06, 0.17];
    for (let i = 0; i < frontHoleFracs.length; i++) {
        const hx = frontHoleFracs[i] * L.fluteL;
        const rim = makeMesh(`shakuhachi_hole_rim_${i + 1}`, holeRimGeo, matRattan);
        rim.position.set(hx, 0, L.rShaft + 0.0012 * S);
        const boreDot = makeMesh(`shakuhachi_hole_bore_${i + 1}`, holePlugGeo, matBore, false);
        boreDot.rotation.x = Math.PI * 0.5;
        boreDot.position.set(hx, 0, L.rShaft - 0.0005 * S);
        fluteGroup.add(rim, boreDot);
    }
    const thumbX = -0.23 * L.fluteL;
    const thumbRim = makeMesh('shakuhachi_thumb_hole_rim', holeRimGeo, matRattan);
    thumbRim.position.set(thumbX, 0, -(L.rShaft + 0.0012 * S));
    const thumbBore = makeMesh('shakuhachi_thumb_hole_bore', holePlugGeo, matBore, false);
    thumbBore.rotation.x = Math.PI * 0.5;
    thumbBore.position.set(thumbX, 0, -(L.rShaft - 0.0005 * S));
    fluteGroup.add(thumbRim, thumbBore);
    holeRimGeo.dispose();
    holePlugGeo.dispose();

    const rootBumpGeo = new THREE.SphereGeometry(0.0072 * S, 7, 5);
    for (let ring = 0; ring < 2; ring++) {
        const count = ring === 0 ? 7 : 6;
        const rxPos = halfFL - (ring === 0 ? 0.024 : 0.056) * S;
        const rRing = (ring === 0 ? L.rBell * 0.96 : L.rBell * 0.80);
        for (let k = 0; k < count; k++) {
            const ang = (k / count) * Math.PI * 2 + ring * 0.45 + (rand() - 0.5) * 0.16;
            const bump = makeMesh(`shakuhachi_root_node_${ring}_${k}`, rootBumpGeo, matBamboo);
            bump.position.set(rxPos + (rand() - 0.5) * 0.006 * S, Math.sin(ang) * rRing, Math.cos(ang) * rRing);
            bump.scale.set(1.15, 0.85, 0.85);
            fluteGroup.add(bump);
        }
    }
    rootBumpGeo.dispose();

    const lampBarGeo = makeRoundedBox(L.plinthW * 0.46, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const lampBar = makeMesh('stand_uplight_strip', lampBarGeo, matGlow, false);
    lampBar.position.set(0, L.deckTopY + 0.005 * S, L.fluteZ + 0.052 * S);
    standGroup.add(lampBar);
    lampBarGeo.dispose();

    if (hasCeremonialKit) {
        const capX = -L.plinthW * 0.34;
        const capZ = L.plinthD * 0.25;
        const capGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.048 * S],
            [0.025 * S, 0.082 * S], [0.018 * S, 0.094 * S], [0, 0.096 * S]
        ], 14);
        const mouthCap = markNamedPart(makeMesh('ceremonial_utaguchi_cap', capGeo, matVelvet));
        mouthCap.position.set(capX, L.deckTopY - 0.004 * S, capZ);
        mouthCap.rotation.z = 0.04;
        const capBandGeo = new THREE.TorusGeometry(0.026 * S, 0.0038 * S, 6, 16);
        const capBand = makeMesh('ceremonial_cap_gold_band', capBandGeo, matBrass);
        capBand.rotation.x = Math.PI * 0.5;
        capBand.position.set(capX, L.deckTopY + 0.018 * S, capZ);
        standGroup.add(mouthCap, capBand);
        capGeo.dispose();
        capBandGeo.dispose();

        const tasselAnchorX = -L.pillarSpanX - L.pillarW * 0.48;
        const tasselAnchorY = evalFluteCenterY(-L.pillarSpanX) - L.rShaft * 1.05;
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [tasselAnchorX, tasselAnchorY, L.fluteZ + 0.014 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-22, 22] }
        }));
        const knot = makeMesh('ceremonial_tassel_knot', new THREE.SphereGeometry(0.013 * S, 8, 6), matBrass);
        tasselPivot.add(knot);
        makeSkinnedTube('ceremonial_silk_tassel', [
            [0, 0, 0],
            [-0.008 * S, -0.045 * S, 0.006 * S],
            [-0.012 * S, -0.095 * S, 0.008 * S],
            [-0.006 * S, -0.145 * S, 0.004 * S]
        ], [0.006 * S, 0.009 * S, 0.013 * S, 0.005 * S], matVelvet, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 10, radialSeg: 8
        });

        const latZ = -L.plinthD * 0.34;
        const latH = 0.16 * S;
        const latW = L.pillarSpanX * 2.02;
        const latTop = makeMesh('ceremonial_lattice_top', makeRoundedBox(latW, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5), matLacquer);
        latTop.position.set(0, L.deckTopY + latH, latZ);
        standGroup.add(latTop);
        for (let i = -2; i <= 2; i++) {
            const sx = (i / 2) * (latW * 0.44);
            makeStrutBetween(`ceremonial_lattice_bar_${i + 3}`, [sx, L.deckTopY - 0.006 * S, latZ], [sx, L.deckTopY + latH, latZ], 0.0085 * S, matRattan, { parent: standGroup });
        }
        const crestGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.014 * S, 14);
        const crest = markNamedPart(makeMesh('ceremonial_rear_crest', crestGeo, matBrass));
        crest.rotation.x = Math.PI * 0.5;
        crest.position.set(0, L.deckTopY + latH * 0.52, latZ + 0.006 * S);
        standGroup.add(crest);
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const lx = sgn * (L.plinthW * 0.40);
            const lanBase = makeMesh(`ceremonial_lantern_base_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.054 * S, 0.018 * S, 0.054 * S, 0.005 * S, 1, 2.5), matBrass);
            lanBase.position.set(lx, L.deckTopY + 0.007 * S, latZ + 0.025 * S);
            const lanCore = makeMesh(`ceremonial_lantern_core_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.058 * S, 0.034 * S, 0.006 * S, 1, 2.4), matGlow, false);
            lanCore.position.set(lx, L.deckTopY + 0.044 * S, latZ + 0.025 * S);
            const lanCap = makeMesh(`ceremonial_lantern_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.056 * S, 0.016 * S, 0.056 * S, 0.005 * S, 1, 2.5), matLacquer);
            lanCap.position.set(lx, L.deckTopY + 0.078 * S, latZ + 0.025 * S);
            standGroup.add(lanBase, lanCore, lanCap);
        }
    }

    addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.plinthW * 0.34, L.deckTopY, L.plinthD * 0.24], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(standGroup, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(fluteGroup, { name: 'col_shakuhachi_flute', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}