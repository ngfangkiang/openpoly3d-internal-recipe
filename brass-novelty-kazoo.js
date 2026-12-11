// Asset: brass_novelty_kazoo | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Brass novelty kazoo collector showcase with sculpted submarine barrel, knurled resonator turret,
// optional mini-gramophone bell flare, orbiting soundwave ring, and walnut-velvet display plinth.

export const meta = {
    id: 'brass_novelty_kazoo',
    name: 'Brass Novelty Kazoo',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_novelty', 'collector_display'],
    sceneTags: ['kazoo', 'brass', 'music', 'novelty', 'instrument', 'vintage', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_brass', options: ['vintage_brass', 'polished_chrome', 'rose_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.78, max: 1.06, step: 0.04 },
        hasTrumpetBell: { type: 'boolean', group: 'structure', default: true },
        hasSoundWaves: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vintage Brass Hero',
            values: { colorway: 'vintage_brass', accentColor: '', bodyLength: 0.92, hasTrumpetBell: true, hasSoundWaves: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Chrome Classic',
            values: { colorway: 'polished_chrome', accentColor: '', bodyLength: 0.78, hasTrumpetBell: false, hasSoundWaves: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Horn Collector',
            values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', bodyLength: 1.06, hasTrumpetBell: true, hasSoundWaves: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Copper Night Resonance',
            values: { colorway: 'rose_copper', accentColor: '#00E5FF', bodyLength: 0.96, hasTrumpetBell: true, hasSoundWaves: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Jazz Chrome Streamline',
            values: { colorway: 'polished_chrome', accentColor: '#FF3B6B', bodyLength: 0.88, hasTrumpetBell: false, hasSoundWaves: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['vintage_brass_bugle', 'wooden_metronome_showcase', 'collector_harmonica_case', 'mini_gramophone_music_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_brass', 'polished_chrome', 'rose_copper'], 'vintage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.78, 1.06, 0.92);
    const hasTrumpetBell = options.hasTrumpetBell !== undefined ? Boolean(options.hasTrumpetBell) : true;
    const hasSoundWaves = options.hasSoundWaves !== undefined ? Boolean(options.hasSoundWaves) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasTrumpetBell, hasSoundWaves, nightMode, scale: S });

    const PALETTES = {
        vintage_brass: {
            metal: '#D4A24C', metalDark: '#9A6E29', wood: '#6E4726',
            velvet: '#8B2635', membrane: '#FFF4DC', glow: '#FF9E2C'
        },
        polished_chrome: {
            metal: '#C4D0DC', metalDark: '#697585', wood: '#2D323C',
            velvet: '#2F6FD6', membrane: '#F4F8FC', glow: '#00E5FF'
        },
        rose_copper: {
            metal: '#D17B58', metalDark: '#8E4932', wood: '#523424',
            velvet: '#2E6F40', membrane: '#FCEEE0', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        halfLen: bodyLength * 0.5 * S,
        rBody: 0.115 * S,
        plinthW: Math.max(0.86, bodyLength * 0.96) * S,
        plinthH: 0.13 * S,
        plinthD: 0.48 * S,
        footH: 0.028 * S,
        plinthBaseY: 0.016 * S,
        plinthTopY: 0.146 * S,
        kazooY: 0.47 * S,
        turretX: -0.07 * bodyLength * S,
        rTurret: 0.088 * S,
        turretH: 0.125 * S,
        rBellOut: 0.145 * S,
        bellLen: 0.21 * S,
        rOrbit: (bodyLength * 0.5 + (hasTrumpetBell ? 0.15 : 0.07)) * S
    });

    const matBrass = makeMat('mat_kazoo_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matBrassDark = makeMat('mat_kazoo_brass_dark', 'secondary_trim', {
        color: pal.metalDark, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82, microKind: 'knurled_grip'
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMembrane = makeMat('mat_kazoo_membrane', 'primary_surface', {
        color: pal.membrane, roughness: 0.62, metalness: 0.02, microKind: 'cloth',
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matBore = makeMat('mat_kazoo_bore', 'stone_mineral', {
        color: '#191C22', roughness: 0.90, metalness: 0.05
    });
    const matGlow = makeMat('mat_kazoo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kazoo_brass) matByName.mat_kazoo_brass.color.set(p.metal);
        if (matByName.mat_kazoo_brass_dark) matByName.mat_kazoo_brass_dark.color.set(p.metalDark);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_kazoo_membrane) {
            matByName.mat_kazoo_membrane.color.set(p.membrane);
            setDayEmissive(matByName.mat_kazoo_membrane, g, 0.06);
            setNightEmissive(matByName.mat_kazoo_membrane, g, 0.55);
        }
        if (matByName.mat_kazoo_glow) {
            matByName.mat_kazoo_glow.color.set(g);
            setDayEmissive(matByName.mat_kazoo_glow, g, 0.32);
            setNightEmissive(matByName.mat_kazoo_glow, g, 1.45);
        }
    });

    // 1. Collector Walnut & Velvet Display Plinth
    const footGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.050 * S, 0.010 * S],
        [0.038 * S, L.footH], [0, L.footH]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.41), 0, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness, 0.95),
        matWood
    ));
    plinth.position.set(0, L.plinthBaseY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const velvetTray = makeMesh(
        'plinth_velvet_tray',
        makeRecessedPanel(L.plinthW * 0.88, 0.032 * S, L.plinthD * 0.78, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }),
        matBrassDark
    );
    velvetTray.position.set(0, L.plinthTopY + 0.004 * S, 0);
    const velvetPad = makeMesh(
        'plinth_velvet_pad',
        makeRoundedBox(L.plinthW * 0.80, 0.018 * S, L.plinthD * 0.66, 0.008 * S, 2, 2.3),
        matVelvet
    );
    velvetPad.position.set(0, L.plinthTopY + 0.010 * S, 0);
    animGroup.add(velvetTray, velvetPad);

    // Front engraved brass spec plaque mounted flush on plinth +Z face
    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.5),
        matBrass
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_kazoo_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181412';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 44px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BRASS NOVELTY KAZOO', w * 0.5, h * 0.42, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('NO. 1 ACOUSTIC COLLECTOR', w * 0.5, h * 0.74, w - 72);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear plinth serial plate & rivets for back_34 inspection
    const rearPlate = makeMesh(
        'plinth_rear_plate',
        makeRecessedPanel(0.32 * S, 0.072 * S, 0.028 * S, 0.018 * S, 0.010 * S, 0.005 * S),
        matBrassDark
    );
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, L.plinthBaseY + L.plinthH * 0.5, -(L.plinthD * 0.5 + 0.004 * S));
    animGroup.add(rearPlate);

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rv = makeMesh(`plinth_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(sx * 0.135 * S, L.plinthBaseY + L.plinthH * 0.5 + sy * 0.020 * S, -(L.plinthD * 0.5 + 0.015 * S));
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // 2. Twin Brass Display Cradle Pedestals
    const cradleSpecs = [
        { tag: 'l', x: -L.halfLen * 0.44, rWrap: L.rBody * 0.96, yDrop: L.rBody * 0.92 },
        { tag: 'r', x: L.halfLen * 0.44, rWrap: L.rBody * 0.80, yDrop: L.rBody * 0.78 }
    ];
    for (const cr of cradleSpecs) {
        const saddleBotY = L.kazooY - cr.yDrop;
        const stemH = Math.max(0.08 * S, saddleBotY - L.plinthTopY + 0.018 * S);
        const crBase = makeMesh(
            `cradle_base_${cr.tag}`,
            makeLatheProfile([[0, 0], [0.068 * S, 0], [0.060 * S, 0.020 * S], [0.036 * S, 0.036 * S], [0, 0.036 * S]], lodSeg(16, 10)),
            matBrassDark
        );
        crBase.position.set(cr.x, L.plinthTopY - 0.004 * S, 0);

        const crStem = makeMesh(
            `cradle_stem_${cr.tag}`,
            makeLatheProfile([
                [0, 0], [0.026 * S, 0], [0.020 * S, stemH * 0.35],
                [0.030 * S, stemH * 0.55], [0.018 * S, stemH * 0.78],
                [0.026 * S, stemH], [0, stemH]
            ], lodSeg(14, 10)),
            matBrass
        );
        crStem.position.set(cr.x, L.plinthTopY + 0.010 * S, 0);

        const yokePts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = -Math.PI * 0.42 + (i / 8) * (Math.PI * 0.84);
            yokePts.push([
                cr.x,
                L.kazooY - Math.cos(ang) * (cr.yDrop - 0.004 * S),
                Math.sin(ang) * (cr.rWrap + 0.010 * S)
            ]);
        }
        const crYoke = makeMesh(
            `cradle_yoke_${cr.tag}`,
            makeTaperedTube(yokePts, 0.016 * S, lodSeg(14, 10), lodSeg(10, 6), { profile: 'strap', aspect: 1.5, widthHint: [1, 0, 0] }),
            matBrass
        );
        animGroup.add(crBase, crStem, crYoke);
    }

    // 3. Sculpted Submarine-Profile Brass Kazoo Barrel
    const barrelPath = [
        [-L.halfLen, L.kazooY, 0],
        [-L.halfLen * 0.68, L.kazooY, 0],
        [-L.halfLen * 0.25, L.kazooY, 0],
        [L.halfLen * 0.18, L.kazooY, 0],
        [L.halfLen * 0.62, L.kazooY, 0],
        [L.halfLen, L.kazooY, 0]
    ];
    const barrelStations = [
        { t: 0.00, profile: 'circle', scaleX: L.rBody * 0.42, scaleY: L.rBody * 0.92 },
        { t: 0.15, profile: 'circle', scaleX: L.rBody * 0.74, scaleY: L.rBody * 1.05 },
        { t: 0.36, profile: 'circle', scaleX: L.rBody * 1.06, scaleY: L.rBody * 1.12 },
        { t: 0.58, profile: 'circle', scaleX: L.rBody * 0.94, scaleY: L.rBody * 0.98 },
        { t: 0.84, profile: 'circle', scaleX: L.rBody * 0.64, scaleY: L.rBody * 0.66 },
        { t: 1.00, profile: 'circle', scaleX: L.rBody * 0.56, scaleY: L.rBody * 0.58 }
    ];
    const barrelGeo = makeLoftSurface(barrelPath, barrelStations, {
        tubularSeg: lodSeg(26, 16), radialSeg: lodSeg(20, 14),
        normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const barrelMesh = markNamedPart(makeMesh('kazoo_barrel', barrelGeo, matBrass));
    animGroup.add(barrelMesh);

    // Flattened mouthpiece rolled lip & dark acoustic bore (-X)
    const mouthLipGeo = makeLatheProfile([
        [0, 0], [L.rBody * 0.94, 0], [L.rBody * 1.04, 0.018 * S],
        [L.rBody * 0.96, 0.036 * S], [L.rBody * 0.72, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(20, 12), [1.0, 1.0, 0.50]);
    const mouthLip = markNamedPart(makeMesh('kazoo_mouthpiece_lip', mouthLipGeo, matBrass));
    mouthLip.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
    mouthLip.position.set(-L.halfLen + 0.016 * S, L.kazooY, 0);

    const mouthBoreGeo = makeLatheProfile([
        [0, 0], [L.rBody * 0.68, 0], [L.rBody * 0.68, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(16, 10), [1.0, 1.0, 0.42]);
    const mouthBore = makeMesh('kazoo_mouthpiece_bore', mouthBoreGeo, matBore);
    mouthBore.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
    mouthBore.position.set(-L.halfLen - 0.008 * S, L.kazooY, 0);
    animGroup.add(mouthLip, mouthBore);

    // Beaded brass reinforcement collars along the barrel
    const ribDefs = [
        { tag: 'front', x: -L.halfLen * 0.56, rx: L.rBody * 0.88, rz: L.rBody * 1.07 },
        { tag: 'mid', x: L.halfLen * 0.24, rx: L.rBody * 0.96, rz: L.rBody * 1.00 },
        { tag: 'rear', x: L.halfLen * 0.72, rx: L.rBody * 0.70, rz: L.rBody * 0.72 }
    ];
    for (const rb of ribDefs) {
        const ringPts = [];
        for (let i = 0; i <= 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            ringPts.push([rb.x, L.kazooY + Math.cos(a) * rb.rx, Math.sin(a) * rb.rz]);
        }
        const ribMesh = makeMesh(
            `kazoo_rib_${rb.tag}`,
            makeTaperedTube(ringPts, 0.013 * S, lodSeg(20, 12), lodSeg(8, 6), { closed: true }),
            matBrassDark
        );
        animGroup.add(ribMesh);
    }

    // Horizontal rolled seam beads on both +Z (front) and -Z (back) flanks
    for (const sz of [-1, 1]) {
        const seamPts = [
            [-L.halfLen * 0.72, L.kazooY, sz * L.rBody * 1.04],
            [-L.halfLen * 0.25, L.kazooY, sz * L.rBody * 1.11],
            [L.halfLen * 0.20, L.kazooY, sz * L.rBody * 0.96],
            [L.halfLen * 0.72, L.kazooY, sz * L.rBody * 0.68]
        ];
        const seam = makeMesh(
            `kazoo_seam_${sz > 0 ? 'front' : 'back'}`,
            makeTaperedTube(seamPts, 0.010 * S, lodSeg(16, 10), 6),
            matBrassDark
        );
        animGroup.add(seam);
    }

    // Rear (-Z) lanyard lug & collector brass ring for back_34 detail
    const lugMesh = makeMesh('kazoo_rear_lug', makeRoundedBox(0.056 * S, 0.044 * S, 0.048 * S, 0.010 * S, 2, 2.4), matBrassDark);
    lugMesh.position.set(L.halfLen * 0.50, L.kazooY, -(L.rBody * 0.78));
    const lanyardGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, lodSeg(16, 10));
    const lanyardRing = makeMesh('kazoo_lanyard_ring', lanyardGeo, matBrass);
    lanyardRing.rotation.x = Math.PI * 0.35;
    lanyardRing.position.set(L.halfLen * 0.50, L.kazooY - 0.022 * S, -(L.rBody * 0.78 + 0.032 * S));
    animGroup.add(lugMesh, lanyardRing);
    lanyardGeo.dispose();

    // Tail exhaust nozzle (+X) OR Novelty Mini-Gramophone Trumpet Bell
    if (hasTrumpetBell) {
        const bellGeo = makeLatheProfile([
            [0, 0], [L.rBody * 0.56, 0], [L.rBody * 0.64, 0.030 * S],
            [L.rBody * 0.72, L.bellLen * 0.35], [L.rBody * 1.02, L.bellLen * 0.72],
            [L.rBellOut, L.bellLen * 0.94], [L.rBellOut * 1.05, L.bellLen],
            [L.rBellOut * 0.90, L.bellLen], [L.rBody * 0.46, L.bellLen * 0.25], [0, L.bellLen * 0.25]
        ], lodSeg(24, 14));
        const bellMesh = markNamedPart(makeMesh('kazoo_trumpet_bell', bellGeo, matBrass));
        bellMesh.rotation.z = -Math.PI * 0.5;
        bellMesh.position.set(L.halfLen - 0.028 * S, L.kazooY, 0);

        const bellBoreGeo = makeLatheProfile([
            [0, 0], [L.rBellOut * 0.84, 0], [L.rBellOut * 0.84, 0.018 * S], [0, 0.018 * S]
        ], lodSeg(18, 12));
        const bellBore = makeMesh('kazoo_trumpet_bore', bellBoreGeo, matBore);
        bellBore.rotation.z = -Math.PI * 0.5;
        bellBore.position.set(L.halfLen + L.bellLen * 0.74, L.kazooY, 0);

        const bellBrace = makeStrutBetween(
            'kazoo_bell_brace',
            [L.halfLen - 0.08 * S, L.kazooY - L.rBody * 0.52, 0],
            [L.halfLen + L.bellLen * 0.45, L.kazooY - L.rBody * 0.72, 0],
            0.012 * S, matBrassDark, { embed: 0.016 * S, parent: animGroup }
        );

        const fingerRingGeo = new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, lodSeg(18, 10));
        const fingerRing = makeMesh('kazoo_finger_hook', fingerRingGeo, matBrass);
        fingerRing.position.set(L.halfLen + 0.018 * S, L.kazooY - L.rBody * 0.92, 0);
        animGroup.add(bellMesh, bellBore, fingerRing);
        fingerRingGeo.dispose();
        void bellBrace;
    } else {
        const tailLipGeo = makeLatheProfile([
            [0, 0], [L.rBody * 0.56, 0], [L.rBody * 0.66, 0.018 * S],
            [L.rBody * 0.60, 0.036 * S], [0, 0.036 * S]
        ], lodSeg(18, 12));
        const tailLip = markNamedPart(makeMesh('kazoo_tail_lip', tailLipGeo, matBrass));
        tailLip.rotation.z = -Math.PI * 0.5;
        tailLip.position.set(L.halfLen - 0.012 * S, L.kazooY, 0);

        const tailBoreGeo = makeLatheProfile([
            [0, 0], [L.rBody * 0.44, 0], [L.rBody * 0.44, 0.014 * S], [0, 0.014 * S]
        ], lodSeg(16, 10));
        const tailBore = makeMesh('kazoo_tail_bore', tailBoreGeo, matBore);
        tailBore.rotation.z = -Math.PI * 0.5;
        tailBore.position.set(L.halfLen + 0.014 * S, L.kazooY, 0);
        animGroup.add(tailLip, tailBore);
    }

    // 4. Iconic Top Resonator Turret, Knurled Cap & Acoustic Membrane
    const turretBaseY = L.kazooY + L.rBody * 0.80;
    const turretChimneyGeo = makeLatheProfile([
        [0, 0], [L.rTurret * 1.18, 0], [L.rTurret * 1.12, 0.028 * S],
        [L.rTurret * 0.96, 0.048 * S], [L.rTurret * 0.96, L.turretH * 0.74],
        [L.rTurret * 1.06, L.turretH * 0.84], [L.rTurret * 1.02, L.turretH], [0, L.turretH]
    ], lodSeg(24, 14));
    const turretChimney = markNamedPart(makeMesh('kazoo_resonator_turret', turretChimneyGeo, matBrass));
    turretChimney.position.set(L.turretX, turretBaseY, 0);
    animGroup.add(turretChimney);

    const turretTopY = turretBaseY + L.turretH;
    const knurlPts = makeCogPoints(22, L.rTurret * 1.14, L.rTurret * 1.02, 0.52);
    const knurlCapGeo = makeBeveledExtrude(knurlPts, 0.036 * S, 0.006 * S, { axis: 'y', bevelSegments: 2 });
    const knurlCap = markNamedPart(makeMesh('kazoo_knurled_cap', knurlCapGeo, matBrassDark));
    knurlCap.position.set(L.turretX, turretTopY + 0.008 * S, 0);

    const capRetainerGeo = new THREE.TorusGeometry(L.rTurret * 0.82, 0.014 * S, 8, lodSeg(22, 14));
    const capRetainer = makeMesh('kazoo_cap_retainer', capRetainerGeo, matBrass);
    capRetainer.rotation.x = Math.PI * 0.5;
    capRetainer.position.set(L.turretX, turretTopY + 0.028 * S, 0);

    const membraneGeo = makeLatheProfile([
        [0, 0], [L.rTurret * 0.78, 0], [L.rTurret * 0.78, 0.014 * S], [0, 0.018 * S]
    ], lodSeg(20, 12));
    const membraneMesh = markNamedPart(makeMesh('kazoo_wax_membrane', membraneGeo, matMembrane));
    membraneMesh.position.set(L.turretX, turretTopY + 0.018 * S, 0);
    animGroup.add(knurlCap, capRetainer, membraneMesh);
    capRetainerGeo.dispose();

    // Crossed brass acoustic grille spokes over the membrane for top_down detail
    const barGeo = makeRoundedBox(L.rTurret * 1.56, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const bar = makeMesh(`kazoo_grille_spoke_${i + 1}`, barGeo, matBrass);
        bar.rotation.y = (i * Math.PI) / 3;
        bar.position.set(L.turretX, turretTopY + 0.036 * S, 0);
        animGroup.add(bar);
    }
    barGeo.dispose();

    // Resonator core emblem on core_pivot (satisfies handheld_showcase energy_core contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.turretX, turretTopY + 0.048 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    }));
    const coreGem = makeMesh(
        'kazoo_resonator_jewel',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))),
        matGlow,
        false
    );
    corePivot.add(coreGem);

    // 5. Optional Orbiting Soundwave Ring & Acoustic Beads
    if (hasSoundWaves) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.kazooY + 0.04 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
        }));
        const waveRingGeo = new THREE.TorusGeometry(L.rOrbit, 0.011 * S, 8, lodSeg(32, 20));
        const waveRing = makeMesh('showcase_soundwave_ring', waveRingGeo, matBrass);
        waveRing.rotation.set(Math.PI * 0.42, 0, 0.18);
        waveRing.userData.allowFloat = true;
        ringPivot.add(waveRing);
        waveRingGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const bx = Math.cos(ang) * L.rOrbit;
            const bz = Math.sin(ang) * L.rOrbit;
            const by = Math.sin(ang + 0.4) * 0.09 * S;
            const bead = makeMesh(`showcase_soundwave_bead_${i + 1}`, beadGeo, matGlow, false);
            bead.position.set(bx, by, bz);
            bead.userData.allowFloat = true;
            ringPivot.add(bead);
        }
        beadGeo.dispose();
    }

    // 6. Standard Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, turretTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_kazoo_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}