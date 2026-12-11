// Asset: bosun_whistle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Naval Boatswain's Call (Buoy + Gun + Keel + Shackle) with optional braided lanyard tassel & mahogany display stand.
// Rig: handheld_showcase (zeroed tassel_pivot -> tassel_1..3_bone hybrid skinning when lanyard enabled) | Pivot: bottom-center.

export const meta = {
    id: 'bosun_whistle',
    name: 'Bosun Whistle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'nautical_signal_tool'],
    sceneTags: ['bosun', 'whistle', 'boatswain', 'nautical', 'pirate', 'brass', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'naval_brass', options: ['naval_brass', 'sterling_silver', 'verdigris_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Admiral Brass Call',
            values: { finish: 'naval_brass', accentColor: '', pipeLength: 1.0, hasLanyard: true, hasDisplayStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Deckhand Pocket Pipe',
            values: { finish: 'sterling_silver', accentColor: '', pipeLength: 0.82, hasLanyard: false, hasDisplayStand: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Ceremonial Flagship Pipe',
            values: { finish: 'naval_brass', accentColor: '#FF9E2C', pipeLength: 1.20, hasLanyard: true, hasDisplayStand: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Ghost Lantern Call',
            values: { finish: 'verdigris_copper', accentColor: '#00E5FF', pipeLength: 1.05, hasLanyard: true, hasDisplayStand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Quartermaster Lanyard Pipe',
            values: { finish: 'sterling_silver', accentColor: '#C93B4B', pipeLength: 0.92, hasLanyard: true, hasDisplayStand: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['nautical_brass_compass', 'pirate_spyglass_tube', 'ship_wheel_helm', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeGroup, makeBonePivot, makeMat, makeMesh,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeSmoothBlob, makeStrutBetween, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['naval_brass', 'sterling_silver', 'verdigris_copper'], 'naval_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeLength = clamp(options.pipeLength, 0.82, 1.22, 1.0);
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, pipeLength, hasLanyard, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: finish === 'naval_brass' ? 'epic' : 'rare'
    });

    const PALETTES = {
        naval_brass: {
            primary: '#D4A24C',
            trim: '#E6BE6A',
            darkMetal: '#4A3A24',
            cord: '#1E3F66',
            velvet: '#7B1E2E',
            wood: '#5E3820',
            gem: '#00E5FF'
        },
        sterling_silver: {
            primary: '#C2CDD8',
            trim: '#D8A648',
            darkMetal: '#3E4652',
            cord: '#9E2A3B',
            velvet: '#1F3A5F',
            wood: '#4B2E1E',
            gem: '#3B9EFF'
        },
        verdigris_copper: {
            primary: '#B86B43',
            trim: '#5FA693',
            darkMetal: '#33423D',
            cord: '#2B4C4F',
            velvet: '#3B2838',
            wood: '#4E3728',
            gem: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.naval_brass;
    const gemHex = resolveHex(accentColor, pal.gem);

    const gunLen = 0.255 * S * pipeLength;
    const rBuoy = 0.066 * S;
    const buoyZ = gunLen * 0.42 + rBuoy * 0.45;
    const mouthZ = buoyZ - gunLen;
    const gunY = 0.118 * S;
    const buoyY = 0.072 * S;
    const keelBotY = 0.012 * S;
    const keelRearZ = mouthZ + 0.036 * S;
    const standBaseH = 0.044 * S;
    const standW = 0.215 * S;
    const standD = (buoyZ - mouthZ) + rBuoy * 2.15 + 0.090 * S;
    const whistleTiltX = hasDisplayStand ? -0.14 : 0.0;
    const whistleLiftY = hasDisplayStand ? (standBaseH + 0.068 * S) : 0.0;

    const L = strictLayout({
        S,
        pipeLength,
        gunLen,
        rBuoy,
        buoyZ,
        mouthZ,
        gunY,
        buoyY,
        keelBotY,
        keelRearZ,
        keelThick: 0.016 * S,
        rGunRear: 0.019 * S,
        rGunFront: 0.0135 * S,
        rShackle: 0.021 * S,
        rShackleTube: 0.0052 * S,
        rCord: 0.0082 * S,
        rPearl: 0.014 * S,
        rFoot: 0.014 * S,
        standBaseH,
        standW,
        standD,
        standCenterZ: (buoyZ + mouthZ) * 0.5 + 0.012 * S,
        whistleTiltX,
        whistleLiftY,
        pickupCenterY: whistleLiftY + buoyY + 0.025 * S
    });

    const matPrimary = makeMat('mat_whistle_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_whistle_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_acoustic_dark', 'metal_hardware', {
        color: pal.darkMetal,
        roughness: 0.58,
        metalness: 0.36,
        hdrMetalness: 0.68
    });
    const matCord = makeMat('mat_lanyard_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'cloth'
    });
    const matGem = makeMat('mat_signal_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matKeelCrest = makeCanvasDecal('mat_keel_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: '#2B2114',
            primaryColor: '#F3D17C',
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    const matStandPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3A2B18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BE6A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF4D4';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText("BOSUN'S CALL", w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.naval_brass;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_whistle_primary) matByName.mat_whistle_primary.color.set(p.primary);
        if (matByName.mat_whistle_trim) matByName.mat_whistle_trim.color.set(p.trim);
        if (matByName.mat_acoustic_dark) matByName.mat_acoustic_dark.color.set(p.darkMetal);
        if (matByName.mat_lanyard_cord) matByName.mat_lanyard_cord.color.set(p.cord);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_signal_gem) {
            matByName.mat_signal_gem.color.set(g);
            setDayEmissive(matByName.mat_signal_gem, g, 0.22);
            setNightEmissive(matByName.mat_signal_gem, g, 1.45);
        }
    });

    const whistleGroup = makeGroup('whistle_assembly');
    whistleGroup.position.set(0, L.whistleLiftY, 0);
    whistleGroup.rotation.x = L.whistleTiltX;
    animGroup.add(whistleGroup);

    // 1. Primary Buoy (Resonator Sphere)
    const buoyPts = [];
    const buoySteps = 12;
    for (let i = 0; i <= buoySteps; i++) {
        const a = -Math.PI * 0.5 + (i / buoySteps) * Math.PI;
        const rx = i === 0 || i === buoySteps ? 0 : Math.cos(a) * L.rBuoy;
        const ry = Math.sin(a) * L.rBuoy * 0.94;
        buoyPts.push([rx, ry]);
    }
    const buoyGeo = bakeConvexEdgeHighlight(makeLatheProfile(buoyPts, lodSeg(20, 14), [0.92, 1.0, 1.08]));
    const buoyMesh = markNamedPart(makeMesh('whistle_buoy', buoyGeo, matPrimary));
    buoyMesh.position.set(0, L.buoyY, L.buoyZ);
    whistleGroup.add(buoyMesh);
    buoyGeo.dispose();

    // Equatorial Buoy Collar Ring & Studs
    const eqBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBuoy * 0.99, 0.0055 * S, 8, lodSeg(22, 14)));
    const eqBand = makeMesh('buoy_equator_band', eqBandGeo, matTrim);
    eqBand.position.set(0, L.buoyY, L.buoyZ);
    eqBand.rotation.x = Math.PI * 0.5;
    eqBand.scale.set(0.92, 1.08, 1.0);
    whistleGroup.add(eqBand);
    eqBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0058 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`buoy_band_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(
            Math.cos(ang) * L.rBuoy * 0.92,
            L.buoyY,
            L.buoyZ + Math.sin(ang) * L.rBuoy * 1.08
        );
        whistleGroup.add(stud);
    }

    // Acoustic Sound Port (Upper-Front of Buoy)
    const portLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.012 * S, 0], [0.025 * S, 0], [0.027 * S, 0.011 * S],
        [0.018 * S, 0.014 * S], [0.012 * S, 0.008 * S]
    ], lodSeg(16, 10)));
    const portLip = markNamedPart(makeMesh('buoy_sound_port_lip', portLipGeo, matTrim));
    portLip.position.set(0, L.buoyY + L.rBuoy * 0.82, L.buoyZ - L.rBuoy * 0.24);
    portLip.rotation.x = -0.28;
    whistleGroup.add(portLip);
    portLipGeo.dispose();

    const portCavGeo = makeLatheProfile([
        [0, 0], [0.0165 * S, 0], [0.0165 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const portCav = makeMesh('buoy_sound_port_cavity', portCavGeo, matDarkMetal);
    portCav.position.set(0, L.buoyY + L.rBuoy * 0.80, L.buoyZ - L.rBuoy * 0.235);
    portCav.rotation.x = -0.28;
    whistleGroup.add(portCav);
    portCavGeo.dispose();

    // Side Emblem Bezels & Localized Glowing Sea-Pearls (+X and -X)
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPearl * 1.48, 0], [L.rPearl * 1.56, 0.007 * S],
        [L.rPearl * 1.15, 0.011 * S], [0, 0.006 * S]
    ], 14));
    const pearlGeo = new THREE.SphereGeometry(L.rPearl, 12, 8);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const bezel = makeMesh(`buoy_bezel_${tag}`, bezelGeo, matTrim);
        bezel.position.set(sgn * L.rBuoy * 0.85, L.buoyY, L.buoyZ);
        bezel.rotation.z = -sgn * Math.PI * 0.5;
        whistleGroup.add(bezel);

        const pearl = markNamedPart(makeMesh(`buoy_signal_pearl_${tag}`, pearlGeo, matGem, false));
        pearl.position.set(sgn * (L.rBuoy * 0.85 + 0.008 * S), L.buoyY, L.buoyZ);
        pearl.scale.set(0.62, 1.0, 1.0);
        whistleGroup.add(pearl);
    }
    bezelGeo.dispose();
    pearlGeo.dispose();

    // 2. Signature Curved Keel Fin (Beveled Extrude along X: u -> +Z, v -> +Y)
    const keelPts2D = [
        [L.keelRearZ, L.gunY - 0.006 * S],
        [L.buoyZ - L.rBuoy * 0.15, L.gunY - 0.014 * S],
        [L.buoyZ + L.rBuoy * 0.20, L.buoyY - L.rBuoy * 0.35],
        [L.buoyZ - L.rBuoy * 0.30, L.keelBotY],
        [L.keelRearZ + 0.022 * S, L.keelBotY],
        [L.keelRearZ - 0.004 * S, L.keelBotY + 0.028 * S]
    ];
    const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keelPts2D, L.keelThick, 0.0038 * S, {
        axis: 'x',
        cornerRadius: 0.008 * S,
        bevelSegments: 2
    }));
    const keelMesh = markNamedPart(makeMesh('whistle_keel_fin', keelGeo, matPrimary));
    whistleGroup.add(keelMesh);
    keelGeo.dispose();

    // Keel Lower Edge Trim Rib
    const keelRibGeo = makeTaperedTube([
        [0, L.keelBotY + 0.026 * S, L.keelRearZ - 0.004 * S],
        [0, L.keelBotY + 0.002 * S, L.keelRearZ + 0.024 * S],
        [0, L.keelBotY + 0.002 * S, (L.keelRearZ + L.buoyZ) * 0.52],
        [0, L.keelBotY + 0.004 * S, L.buoyZ - L.rBuoy * 0.28]
    ], 0.0068 * S, 14, 8, { profile: 'd_trim' });
    whistleGroup.add(makeMesh('keel_lower_trim_rib', keelRibGeo, matTrim));
    keelRibGeo.dispose();

    // Maritime Anchor Crest Decals on both +X and -X Keel Faces
    const decalDiam = 0.062 * S;
    mountSurfaceDecal('keel_crest_l', keelMesh, matKeelCrest, [decalDiam, decalDiam], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [-0.015 * S, -0.006 * S],
        conformToSurface: 'auto',
        parent: whistleGroup
    });
    mountSurfaceDecal('keel_crest_r', keelMesh, matKeelCrest, [decalDiam, decalDiam], {
        face: '-x',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [0.015 * S, -0.006 * S],
        conformToSurface: 'auto',
        parent: whistleGroup
    });

    // 3. The Gun (Tapered Blowpipe Tube + Mouthpiece + Turned Ferrules)
    const gunPts = [
        [0, L.gunY + 0.004 * S, L.mouthZ],
        [0, L.gunY + 0.002 * S, L.mouthZ + L.gunLen * 0.38],
        [0, L.gunY + 0.006 * S, L.mouthZ + L.gunLen * 0.72],
        [0, L.buoyY + L.rBuoy * 0.82, L.buoyZ - L.rBuoy * 0.42]
    ];
    const gunGeo = makeTaperedTube(gunPts, [L.rGunRear, L.rGunRear * 0.90, L.rGunFront * 1.05, L.rGunFront], lodSeg(20, 12), lodSeg(14, 10));
    whistleGroup.add(markNamedPart(makeMesh('whistle_gun_pipe', gunGeo, matPrimary)));
    gunGeo.dispose();

    // Flared Ergonomic Mouthpiece Flange (-Z end)
    const mouthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rGunRear * 1.42, -0.020 * S], [L.rGunRear * 1.50, -0.010 * S],
        [L.rGunRear * 1.12, 0.006 * S], [L.rGunRear * 1.02, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(16, 12), [1.18, 1.0, 0.86]));
    const mouthMesh = markNamedPart(makeMesh('whistle_mouthpiece', mouthGeo, matTrim));
    mouthMesh.position.set(0, L.gunY + 0.004 * S, L.mouthZ - 0.004 * S);
    mouthMesh.rotation.x = Math.PI * 0.5;
    whistleGroup.add(mouthMesh);
    mouthGeo.dispose();

    const mouthBoreGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rGunRear * 0.72, -0.004 * S], [L.rGunRear * 0.72, 0.006 * S], [0, 0.006 * S]
    ], 12, [1.12, 1.0, 0.80]);
    const mouthBore = makeMesh('whistle_mouthpiece_bore', mouthBoreGeo, matDarkMetal);
    mouthBore.position.set(0, L.gunY + 0.004 * S, L.mouthZ - 0.024 * S);
    mouthBore.rotation.x = Math.PI * 0.5;
    whistleGroup.add(mouthBore);
    mouthBoreGeo.dispose();

    // Three Turned Brass Ferrules along Gun
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rGunRear * 1.18, -0.012 * S], [L.rGunRear * 1.28, -0.005 * S],
        [L.rGunRear * 1.28, 0.005 * S], [L.rGunRear * 1.18, 0.012 * S], [0, 0.012 * S]
    ], 14));
    const ferruleSpecs = [
        ['gun_ferrule_rear', 0.14, 1.04],
        ['gun_ferrule_mid', 0.48, 0.96],
        ['gun_ferrule_front', 0.80, 0.88]
    ];
    for (const [fName, frac, fScale] of ferruleSpecs) {
        const fMesh = makeMesh(fName, ferruleGeo, matTrim);
        fMesh.position.set(0, L.gunY + 0.004 * S + (frac > 0.7 ? 0.004 * S : 0), L.mouthZ + L.gunLen * frac);
        fMesh.rotation.x = Math.PI * 0.5;
        fMesh.scale.set(fScale, 1.0, fScale);
        whistleGroup.add(fMesh);
    }
    ferruleGeo.dispose();

    // Mid-Ferrule Tactile Studs
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const fStud = makeMesh(`ferrule_mid_stud_${i + 1}`, studGeo, matPrimary);
        fStud.position.set(
            Math.cos(a) * L.rGunRear * 1.20,
            L.gunY + 0.004 * S + Math.sin(a) * L.rGunRear * 1.20,
            L.mouthZ + L.gunLen * 0.48
        );
        whistleGroup.add(fStud);
    }
    studGeo.dispose();

    // 4. Shackle Eye Ring at Rear-Bottom Corner of Keel
    const shackleBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.012 * S, -0.014 * S], [0.014 * S, 0], [0.012 * S, 0.014 * S], [0, 0.014 * S]
    ], 10));
    const shackleBoss = makeMesh('whistle_shackle_boss', shackleBossGeo, matTrim);
    shackleBoss.position.set(0, L.keelBotY + 0.024 * S, L.keelRearZ - 0.002 * S);
    shackleBoss.rotation.z = Math.PI * 0.5;
    whistleGroup.add(shackleBoss);
    shackleBossGeo.dispose();

    const shackleGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rShackle, L.rShackleTube, 8, 16));
    const shackleMesh = markNamedPart(makeMesh('whistle_shackle_ring', shackleGeo, matTrim));
    shackleMesh.position.set(0, L.keelBotY + 0.022 * S, L.keelRearZ - L.rShackle * 0.92);
    shackleMesh.rotation.y = Math.PI * 0.5;
    whistleGroup.add(shackleMesh);
    shackleGeo.dispose();

    // 5. Optional Braided Nautical Lanyard, Monkey's Fist & Hybrid-Skinned Tassel
    if (hasLanyard) {
        const shackleTipLocal = new THREE.Vector3(0, L.keelBotY + 0.022 * S, L.keelRearZ - L.rShackle * 1.85);
        whistleGroup.updateMatrixWorld(true);
        const shackleTipWorld = shackleTipLocal.clone().applyMatrix4(whistleGroup.matrix);

        // Swivel Clasp mounted on Shackle
        const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.010 * S, 0], [0.012 * S, 0.018 * S], [0.008 * S, 0.028 * S], [0, 0.028 * S]
        ], 10));
        const claspMesh = markNamedPart(makeMesh('lanyard_swivel_clasp', claspGeo, matTrim));
        claspMesh.position.set(shackleTipWorld.x, shackleTipWorld.y, shackleTipWorld.z);
        claspMesh.rotation.x = -Math.PI * 0.5;
        animGroup.add(claspMesh);
        claspGeo.dispose();

        // Coiled Braided Lanyard resting cleanly on plinth or floor
        const restY = hasDisplayStand ? (L.standBaseH + L.rCord * 1.05) : (L.keelBotY + L.rCord * 0.95);
        const loopSideX = hasDisplayStand ? (L.standW * 0.36) : (0.092 * S);
        const cordPts = [
            [0, shackleTipWorld.y, shackleTipWorld.z - 0.018 * S],
            [loopSideX * 0.45, Math.max(restY + 0.025 * S, shackleTipWorld.y * 0.65), shackleTipWorld.z - 0.048 * S],
            [loopSideX, restY + 0.004 * S, L.keelRearZ + 0.010 * S],
            [loopSideX * 0.96, restY, L.buoyZ - 0.030 * S],
            [loopSideX * 0.35, restY + 0.002 * S, L.buoyZ + L.rBuoy * 1.18],
            [-loopSideX * 0.55, restY, L.buoyZ + L.rBuoy * 0.82],
            [-loopSideX * 0.88, restY + 0.004 * S, L.keelRearZ + 0.040 * S],
            [-loopSideX * 0.42, Math.max(restY + 0.018 * S, shackleTipWorld.y * 0.55), shackleTipWorld.z - 0.036 * S],
            [0, shackleTipWorld.y, shackleTipWorld.z - 0.018 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(34, 22), 8);
        animGroup.add(markNamedPart(makeMesh('lanyard_braided_cord', cordGeo, matCord)));
        cordGeo.dispose();

        // Monkey's Fist Decorative Knot resting on front-left coil
        const knotX = loopSideX * 0.88;
        const knotZ = L.buoyZ - 0.015 * S;
        const knotY = restY + 0.014 * S;
        const knotCoreGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, seed: 17 });
        const knotCore = markNamedPart(makeMesh('lanyard_monkeys_fist', knotCoreGeo, matCord));
        knotCore.position.set(knotX, knotY, knotZ);
        animGroup.add(knotCore);
        knotCoreGeo.dispose();

        const knotWrapGeo = new THREE.TorusGeometry(0.019 * S, 0.0052 * S, 6, 12);
        for (const [wi, rx, ry] of [[1, 0, 0], [2, Math.PI * 0.5, 0], [3, 0, Math.PI * 0.5]]) {
            const wMesh = makeMesh(`monkeys_fist_wrap_${wi}`, knotWrapGeo, matTrim);
            wMesh.position.set(knotX, knotY, knotZ);
            wMesh.rotation.set(rx, ry, 0);
            animGroup.add(wMesh);
        }
        knotWrapGeo.dispose();

        // Hybrid-Skinned Swaying Tassel (tassel_pivot -> tassel_1..3_bone)
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [0, shackleTipWorld.y, shackleTipWorld.z - 0.024 * S], {
            role: 'cloth_chain',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-35, 35] }
        });
        const tasselCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.013 * S, -0.014 * S], [0.009 * S, -0.018 * S], [0, -0.018 * S]
        ], 10));
        tasselPivot.add(makeMesh('tassel_brass_cap', tasselCapGeo, matTrim));
        tasselCapGeo.dispose();

        const tasselDrop = Math.min(0.072 * S, Math.max(0.036 * S, shackleTipWorld.y - restY + 0.008 * S));
        makeSkinnedTube('lanyard_tassel_fringe', [
            [0, -0.012 * S, 0],
            [0, -tasselDrop * 0.45, -0.008 * S],
            [0, -tasselDrop * 0.80, -0.018 * S],
            [0, -tasselDrop, -0.026 * S]
        ], [0.009 * S, 0.014 * S, 0.016 * S, 0.011 * S], matCord, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            tubularSeg: 12,
            radialSeg: 8
        });
    }

    // 6. Optional Mahogany & Brass Nautical Display Stand
    if (hasDisplayStand) {
        const standGroup = makeGroup('display_stand');
        animGroup.add(standGroup);

        const footH = 0.012 * S;
        const plinthH = L.standBaseH - footH;

        // 4 Turned Brass Corner Feet
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, footH * 0.55], [L.rFoot * 0.72, footH + 0.006 * S], [0, footH + 0.006 * S]
        ], 12));
        for (const [fxIdx, sx] of [-1, 1].entries()) {
            for (const [fzIdx, sz] of [-1, 1].entries()) {
                const foot = makeMesh(`stand_brass_foot_${fxIdx * 2 + fzIdx + 1}`, footGeo, matTrim);
                foot.position.set(
                    sx * (L.standW * 0.5 - 0.024 * S),
                    0,
                    L.standCenterZ + sz * (L.standD * 0.5 - 0.028 * S)
                );
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Stepped Mahogany Plinth Base
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, plinthH, L.standD, 0.012 * S, 2, 2.35));
        const plinthMesh = markNamedPart(makeMesh('stand_mahogany_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, footH + plinthH * 0.5, L.standCenterZ);
        standGroup.add(plinthMesh);
        plinthGeo.dispose();

        // Recessed Velvet Cushion Deck (inset cleanly on top of plinth, zero Z-fighting)
        const bedH = 0.016 * S;
        const bedGeo = makeRecessedPanel(L.standW - 0.024 * S, bedH, L.standD - 0.028 * S, 0.014 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' });
        const bedMesh = markNamedPart(makeMesh('stand_velvet_tray', bedGeo, matVelvet));
        bedMesh.position.set(0, L.standBaseH + bedH * 0.5 - 0.004 * S, L.standCenterZ);
        standGroup.add(bedMesh);
        bedGeo.dispose();

        // Twin Brass Cradle Stanchions Supporting the Keel at Exact Tilted Contact Height
        const supportZList = [L.keelRearZ + 0.036 * S, L.buoyZ - L.rBuoy * 0.45];
        const cosT = Math.cos(L.whistleTiltX);
        const sinT = Math.sin(L.whistleTiltX);
        for (let si = 0; si < supportZList.length; si++) {
            const zLocal = supportZList[si];
            const yLocal = L.keelBotY + 0.008 * S;
            const yContact = L.whistleLiftY + (yLocal * cosT - zLocal * sinT);
            const zContact = yLocal * sinT + zLocal * cosT;
            const postBaseY = L.standBaseH - 0.004 * S;

            makeStrutBetween(`stand_cradle_post_${si + 1}`, [0, postBaseY, zContact], [0, yContact, zContact], [0.011 * S, 0.0085 * S], matTrim, {
                embedA: 0.008 * S,
                embedB: 0.006 * S,
                radialSeg: 10,
                parent: standGroup
            });

            // Sculpted U-Cradle Yoke Embracing the Keel
            const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.keelThick + 0.024 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.3));
            const yoke = makeMesh(`stand_cradle_yoke_${si + 1}`, yokeGeo, matTrim);
            yoke.position.set(0, yContact - 0.004 * S, zContact);
            yoke.rotation.x = L.whistleTiltX;
            standGroup.add(yoke);
            yokeGeo.dispose();

            for (const [ci, cSgn] of [-1, 1].entries()) {
                const prongGeo = makeRoundedBox(0.007 * S, 0.024 * S, 0.015 * S, 0.0025 * S, 1, 2.3);
                const prong = makeMesh(`stand_cradle_prong_${si + 1}_${ci + 1}`, prongGeo, matTrim);
                prong.position.set(cSgn * (L.keelThick * 0.5 + 0.006 * S), yContact + 0.008 * S, zContact);
                prong.rotation.x = L.whistleTiltX;
                standGroup.add(prong);
                prongGeo.dispose();
            }
        }

        // Front Engraved Brass Nameplate Plaque
        const plaqueW = 0.118 * S;
        const plaqueH = 0.028 * S;
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.008 * S, 0.0025 * S, 1, 2.2));
        const plaqueMesh = markNamedPart(makeMesh('stand_nameplate', plaqueGeo, matTrim));
        plaqueMesh.position.set(0, footH + plinthH * 0.5, L.standCenterZ + L.standD * 0.5 + 0.002 * S);
        standGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_nameplate_text', plaqueMesh, matStandPlaque, [plaqueW * 0.90, plaqueH * 0.84], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            parent: standGroup
        });
    }

    // Standard Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.pickupCenterY, L.standCenterZ], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', whistleGroup, [0, L.gunY, L.mouthZ + L.gunLen * 0.48], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_bosun_whistle_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}