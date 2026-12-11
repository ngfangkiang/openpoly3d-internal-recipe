// Asset: library_indoor_plant | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted library floor planter on turned walnut stand with glazed ceramic urn, brass plaque, uplight, and 3 botanical foliage styles.
// Rig: static_diorama | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'library_indoor_plant',
    name: 'Library Indoor Plant',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interior_decor', 'botanical_accent', 'ambient_lighting'],
    sceneTags: ['library', 'plant', 'indoor', 'planter', 'botanical', 'interior', 'wood', 'ceramic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_terracotta', options: ['heritage_terracotta', 'oxford_emerald', 'ivory_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        foliageStyle: { type: 'select', group: 'structure', default: 'fiddle_fig', options: ['fiddle_fig', 'monstera_lush', 'parlor_palm'] },
        hasStandAndLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Fiddle Fig',
            values: { colorway: 'heritage_terracotta', accentColor: '', canopySpread: 1.0, foliageStyle: 'fiddle_fig', hasStandAndLight: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Floor Palm',
            values: { colorway: 'ivory_brass', accentColor: '', canopySpread: 0.80, foliageStyle: 'parlor_palm', hasStandAndLight: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Oxford Monstera',
            values: { colorway: 'oxford_emerald', accentColor: '', canopySpread: 1.25, foliageStyle: 'monstera_lush', hasStandAndLight: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Evening Reading Nook',
            values: { colorway: 'heritage_terracotta', accentColor: '#FF9E2C', canopySpread: 1.05, foliageStyle: 'fiddle_fig', hasStandAndLight: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Parlor Palm',
            values: { colorway: 'oxford_emerald', accentColor: '#66E8B8', canopySpread: 1.10, foliageStyle: 'parlor_palm', hasStandAndLight: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'library_reading_armchair',
        'library_mahogany_bookshelf',
        'library_brass_banker_lamp',
        'library_rolling_book_cart'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_terracotta', 'oxford_emerald', 'ivory_brass'], 'heritage_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopySpread = clamp(options.canopySpread, 0.80, 1.25, 1.0);
    const foliageStyle = pick(options.foliageStyle, ['fiddle_fig', 'monstera_lush', 'parlor_palm'], 'fiddle_fig');
    const hasStandAndLight = options.hasStandAndLight !== undefined ? Boolean(options.hasStandAndLight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, canopySpread, foliageStyle, hasStandAndLight, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_terracotta: {
            pot: '#B85C3E', potRim: '#9E482E', wood: '#6E4726', brass: '#D4A24C',
            leafDark: '#2A6B41', leafFresh: '#4FA352', moss: '#4E7A38', soil: '#3A2B20',
            pebble: '#9C968A', bark: '#6B4E35', glow: '#FF9E2C', plaqueBg: '#2B1F16'
        },
        oxford_emerald: {
            pot: '#235347', potRim: '#1B4036', wood: '#5A3A22', brass: '#D9AE57',
            leafDark: '#26633D', leafFresh: '#53AD5A', moss: '#46733A', soil: '#33261D',
            pebble: '#A8A296', bark: '#614630', glow: '#FFAD42', plaqueBg: '#162B25'
        },
        ivory_brass: {
            pot: '#EAE2D2', potRim: '#D6CCBA', wood: '#9C6B3F', brass: '#CFA049',
            leafDark: '#2F7245', leafFresh: '#5AB058', moss: '#52803E', soil: '#3D2E22',
            pebble: '#8F8A80', bark: '#73563C', glow: '#FFE08A', plaqueBg: '#362B22'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standH = hasStandAndLight ? 0.24 * S : 0.0;
    const saucerH = hasStandAndLight ? 0.0 : 0.042 * S;
    const potBaseY = hasStandAndLight ? standH - 0.045 * S : saucerH - 0.016 * S;
    const potH = 0.36 * S;
    const potRimY = potBaseY + potH;

    const L = strictLayout({
        S, canopySpread,
        standH, saucerH, potBaseY, potH, potRimY,
        soilY: potRimY - 0.032 * S,
        rPotBot: 0.145 * S,
        rPotMid: 0.215 * S,
        rPotTop: 0.198 * S,
        rPotRim: 0.212 * S,
        rStandSpan: 0.228 * S,
        rLegBot: 0.016 * S,
        rLegTop: 0.024 * S,
        standLegH: 0.35 * S,
        canopyBaseH: (foliageStyle === 'parlor_palm' ? 0.86 : foliageStyle === 'monstera_lush' ? 0.78 : 0.94) * S,
        plaqueW: 0.145 * S,
        plaqueH: 0.064 * S,
        plaqueD: 0.014 * S
    });

    const matPot = makeMat('mat_pot_ceramic', 'primary_surface', {
        color: pal.pot, roughness: 0.38, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matPotTrim = makeMat('mat_pot_rim', 'secondary_trim', {
        color: pal.potRim, roughness: 0.44, metalness: 0.04
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSoil = makeMat('mat_soil_matte', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.0
    });
    const matPebble = makeMat('mat_pebble_stone', 'stone_mineral', {
        color: pal.pebble, roughness: 0.62, metalness: 0.02
    });
    const matBark = makeMat('mat_stem_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.80, metalness: 0.02, microKind: 'bark'
    });
    const matLeafDark = makeMat('mat_leaf_deep', 'organic_skin', {
        color: pal.leafDark, roughness: 0.42, metalness: 0.02
    });
    const matLeafFresh = makeMat('mat_leaf_fresh', 'organic_skin', {
        color: pal.leafFresh, roughness: 0.46, metalness: 0.02
    });
    const matMoss = makeMat('mat_moss_tuft', 'cloth_accent', {
        color: pal.moss, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_uplight_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const speciesTitles = {
        fiddle_fig: ['FICUS LYRATA', 'READING ROOM · III'],
        monstera_lush: ['MONSTERA DELICIOSA', 'BOTANICAL ARCHIVE'],
        parlor_palm: ['CHAMAEDOREA ELEGANS', 'VICTORIAN PARLOR']
    };
    const [latinName, subLabel] = speciesTitles[foliageStyle] || speciesTitles.fiddle_fig;

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(latinName, w * 0.5, h * 0.42, w - 80);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(subLabel, w * 0.5, h * 0.72, w - 90);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pot_ceramic) matByName.mat_pot_ceramic.color.set(p.pot);
        if (matByName.mat_pot_rim) matByName.mat_pot_rim.color.set(p.potRim);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_leaf_deep) matByName.mat_leaf_deep.color.set(p.leafDark);
        if (matByName.mat_leaf_fresh) matByName.mat_leaf_fresh.color.set(p.leafFresh);
        if (matByName.mat_moss_tuft) matByName.mat_moss_tuft.color.set(p.moss);
        if (matByName.mat_uplight_glow) {
            matByName.mat_uplight_glow.color.set(g);
            setDayEmissive(matByName.mat_uplight_glow, g, 0.15);
            setNightEmissive(matByName.mat_uplight_glow, g, 1.65);
        }
    });

    const baseGroup = makeGroup('planter_base_group');
    const foliageGroup = makeGroup('foliage_canopy_group');
    animGroup.add(baseGroup, foliageGroup);

    if (hasStandAndLight) {
        const legGeo = makeLatheProfile([
            [0, 0],
            [L.rLegBot, 0],
            [L.rLegBot * 1.12, 0.045 * S],
            [L.rLegTop, L.standLegH - 0.025 * S],
            [L.rLegTop * 0.82, L.standLegH],
            [0, L.standLegH]
        ], 12);
        const ferruleGeo = makeLatheProfile([
            [0, 0],
            [L.rLegBot * 1.15, 0],
            [L.rLegBot * 1.24, 0.052 * S],
            [0, 0.052 * S]
        ], 12);

        const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        const legTags = ['fl', 'bl', 'br', 'fr'];
        for (let i = 0; i < 4; i++) {
            const ang = legAngles[i];
            const lx = Math.cos(ang) * L.rStandSpan;
            const lz = Math.sin(ang) * L.rStandSpan;
            const leg = markNamedPart(makeMesh(`stand_leg_${legTags[i]}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`stand_ferrule_${legTags[i]}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            baseGroup.add(leg, ferrule);
        }
        legGeo.dispose();
        ferruleGeo.dispose();

        const stretcherA = markNamedPart(makeMesh('stand_stretcher_a', makeRoundedBox(L.rStandSpan * 2.04, 0.030 * S, 0.036 * S, 0.008 * S, 2, 2.4), matWood));
        stretcherA.position.set(0, L.standH - 0.042 * S, 0);
        stretcherA.rotation.y = Math.PI * 0.25;

        const stretcherB = makeMesh('stand_stretcher_b', makeRoundedBox(L.rStandSpan * 2.04, 0.030 * S, 0.036 * S, 0.008 * S, 2, 2.4), matWood);
        stretcherB.position.set(0, L.standH - 0.024 * S, 0);
        stretcherB.rotation.y = -Math.PI * 0.25;

        const hubBoss = makeMesh('stand_center_boss', makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.062 * S, 0.036 * S], [0, 0.036 * S]
        ], 14), matBrass);
        hubBoss.position.set(0, L.standH - 0.052 * S, 0);
        baseGroup.add(stretcherA, stretcherB, hubBoss);

        const ringPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rStandSpan, L.standLegH - 0.048 * S, Math.sin(a) * L.rStandSpan]);
        }
        const standRing = markNamedPart(makeMesh('stand_cradle_ring', makeTaperedTube(ringPts, 0.012 * S, 24, 8, { closed: true }), matBrass));
        baseGroup.add(standRing);
    } else {
        const saucerGeo = makeLatheProfile([
            [0, 0],
            [L.rPotBot * 1.12, 0],
            [L.rPotBot * 1.32, 0.018 * S],
            [L.rPotBot * 1.36, L.saucerH],
            [L.rPotBot * 1.24, L.saucerH],
            [L.rPotBot * 1.14, 0.016 * S],
            [0, 0.016 * S]
        ], 20);
        const saucer = markNamedPart(makeMesh('planter_ceramic_saucer', saucerGeo, matPotTrim));
        baseGroup.add(saucer);
        saucerGeo.dispose();
    }

    const potGeo = makeLatheProfile([
        [0, 0],
        [L.rPotBot * 0.94, 0],
        [L.rPotBot, 0.018 * S],
        [L.rPotMid * 0.94, L.potH * 0.28],
        [L.rPotMid, L.potH * 0.56],
        [L.rPotTop, L.potH * 0.84],
        [L.rPotRim, L.potH * 0.92],
        [L.rPotRim, L.potH],
        [L.rPotTop * 0.91, L.potH],
        [L.rPotTop * 0.88, L.potH * 0.82],
        [0, L.potH * 0.80]
    ], 22);
    const potMesh = markNamedPart(makeMesh('planter_ceramic_pot', potGeo, matPot));
    potMesh.position.set(0, L.potBaseY, 0);
    baseGroup.add(potMesh);
    potGeo.dispose();

    const bandTopGeo = makeLatheProfile([
        [0, 0],
        [L.rPotTop + 0.008 * S, 0],
        [L.rPotTop + 0.014 * S, 0.010 * S],
        [L.rPotTop + 0.014 * S, 0.022 * S],
        [L.rPotTop + 0.008 * S, 0.030 * S],
        [0, 0.030 * S]
    ], 22);
    const bandTop = markNamedPart(makeMesh('pot_brass_band_top', bandTopGeo, matBrass));
    bandTop.position.set(0, L.potBaseY + L.potH * 0.78, 0);

    const bandBotGeo = makeLatheProfile([
        [0, 0],
        [L.rPotMid * 0.95 + 0.006 * S, 0],
        [L.rPotMid * 0.95 + 0.012 * S, 0.009 * S],
        [L.rPotMid * 0.95 + 0.006 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 22);
    const bandBot = makeMesh('pot_brass_band_low', bandBotGeo, matBrass);
    bandBot.position.set(0, L.potBaseY + L.potH * 0.25, 0);
    baseGroup.add(bandTop, bandBot);
    bandTopGeo.dispose();
    bandBotGeo.dispose();

    const rivetGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.010 * S, 0.008 * S], [0, 0.010 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const rMed = L.rPotTop + 0.012 * S;
        const riv = makeMesh(`pot_brass_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.sin(a) * rMed, L.potBaseY + L.potH * 0.825, Math.cos(a) * rMed);
        riv.rotation.set(Math.PI * 0.5, 0, -a);
        baseGroup.add(riv);
    }
    rivetGeo.dispose();

    const plaqueFrame = markNamedPart(makeMesh(
        'pot_botanical_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    plaqueFrame.position.set(0, L.potBaseY + L.potH * 0.54, L.rPotMid + 0.003 * S);
    baseGroup.add(plaqueFrame);
    mountSurfaceDecal('pot_plaque_face', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045
    });

    const rearTag = markNamedPart(makeMesh(
        'pot_rear_catalog_tag',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    rearTag.position.set(0, L.potBaseY + L.potH * 0.54, -(L.rPotMid + 0.002 * S));
    baseGroup.add(rearTag);

    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rPotTop * 0.89, 0],
        [L.rPotTop * 0.87, 0.028 * S],
        [L.rPotTop * 0.55, 0.056 * S],
        [0, 0.068 * S]
    ], 18);
    const soilMound = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, L.soilY - 0.026 * S, 0);
    baseGroup.add(soilMound);
    soilGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const a = i * 1.05 + 0.35;
        const dist = (0.075 + (i % 3) * 0.028) * S;
        const rPebble = (0.018 + (i % 2) * 0.007) * S;
        const peb = makeMesh(`soil_river_pebble_${i}`, makeSmoothBlob(rPebble, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.0, seed: 31 + i * 7 }), matPebble);
        peb.position.set(Math.cos(a) * dist, L.soilY + 0.008 * S, Math.sin(a) * dist);
        peb.rotation.set((rand() - 0.5) * 0.16, a, (rand() - 0.5) * 0.16);
        baseGroup.add(peb);
    }

    for (let i = 0; i < 4; i++) {
        const a = i * 1.57 + 0.72;
        const dist = 0.095 * S;
        const moss = makeMesh(`soil_moss_cushion_${i}`, makeSmoothBlob(0.042 * S, { wSeg: 12, hSeg: 8, amp: 0.22, scaleX: 1.3, scaleY: 0.52, scaleZ: 1.1, seed: 91 + i * 11 }), matMoss);
        moss.position.set(Math.cos(a) * dist, L.soilY + 0.012 * S, Math.sin(a) * dist);
        baseGroup.add(moss);
    }

    const stakeX = -0.115 * S, stakeZ = 0.068 * S;
    makeStrutBetween('botanical_marker_pin', [stakeX, L.soilY - 0.02 * S, stakeZ], [stakeX - 0.018 * S, L.soilY + 0.11 * S, stakeZ + 0.012 * S], 0.005 * S, matBrass, { parent: baseGroup, embed: 0.01 * S });
    const markerHead = makeMesh('botanical_marker_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.5)), matBrass);
    markerHead.position.set(stakeX - 0.020 * S, L.soilY + 0.112 * S, stakeZ + 0.014 * S);
    markerHead.rotation.set(-0.28, -0.45, 0.06);
    baseGroup.add(markerHead);

    if (hasStandAndLight) {
        const lampAng = -0.58;
        const rimX = Math.sin(lampAng) * (L.rPotRim - 0.012 * S);
        const rimZ = Math.cos(lampAng) * (L.rPotRim - 0.012 * S);
        const clampBox = markNamedPart(makeMesh('uplight_rim_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.048 * S, 0.006 * S, 2, 2.5)), matBrass));
        clampBox.position.set(rimX, L.potRimY - 0.006 * S, rimZ);
        clampBox.rotation.y = lampAng;
        baseGroup.add(clampBox);

        const headX = rimX * 0.78, headY = L.potRimY + 0.075 * S, headZ = rimZ * 0.78;
        makeStrutBetween('uplight_neck_arm', [rimX, L.potRimY + 0.012 * S, rimZ], [headX, headY, headZ], 0.008 * S, matBrass, { parent: baseGroup, embed: 0.012 * S });

        const cowlGroup = makeGroup('uplight_cowl_group');
        cowlGroup.position.set(headX, headY, headZ);
        cowlGroup.rotation.set(0.42, lampAng + Math.PI, 0);
        const cowlGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.036 * S, 0.052 * S], [0.030 * S, 0.056 * S], [0.016 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const cowlMesh = markNamedPart(makeMesh('uplight_brass_cowl', cowlGeo, matBrass));
        const lensGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.014 * S], [0, 0.018 * S]], 12);
        const lensMesh = makeMesh('uplight_emissive_lens', lensGeo, matGlow, false);
        lensMesh.position.set(0, 0.026 * S, 0);
        cowlGroup.add(cowlMesh, lensMesh);
        baseGroup.add(cowlGroup);
        cowlGeo.dispose();
        lensGeo.dispose();
    } else {
        const jewelBase = makeMesh('rim_moisture_bezel', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.015 * S, 0.012 * S], [0, 0.012 * S]], 10), matBrass);
        jewelBase.position.set(0.095 * S, L.soilY + 0.022 * S, 0.095 * S);
        const jewelCore = makeMesh('rim_moisture_glow', makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.05 }), matGlow, false);
        jewelCore.position.set(0.095 * S, L.soilY + 0.036 * S, 0.095 * S);
        baseGroup.add(jewelBase, jewelCore);
    }

    const fiddleLeafPts = [
        [0.0, 0.0],
        [0.038 * S, 0.022 * S],
        [0.068 * S, 0.068 * S],
        [0.054 * S, 0.125 * S],
        [0.088 * S, 0.195 * S],
        [0.078 * S, 0.260 * S],
        [0.038 * S, 0.300 * S],
        [0.0, 0.315 * S],
        [-0.038 * S, 0.300 * S],
        [-0.078 * S, 0.260 * S],
        [-0.088 * S, 0.195 * S],
        [-0.054 * S, 0.125 * S],
        [-0.068 * S, 0.068 * S],
        [-0.038 * S, 0.022 * S]
    ];

    const monsteraLeafPts = [
        [0.0, 0.0],
        [0.065 * S, 0.012 * S],
        [0.115 * S, 0.068 * S],
        [0.048 * S, 0.092 * S],
        [0.128 * S, 0.128 * S],
        [0.122 * S, 0.175 * S],
        [0.052 * S, 0.192 * S],
        [0.105 * S, 0.232 * S],
        [0.058 * S, 0.285 * S],
        [0.0, 0.312 * S],
        [-0.058 * S, 0.285 * S],
        [-0.105 * S, 0.232 * S],
        [-0.052 * S, 0.192 * S],
        [-0.122 * S, 0.175 * S],
        [-0.128 * S, 0.128 * S],
        [-0.048 * S, 0.092 * S],
        [-0.115 * S, 0.068 * S],
        [-0.065 * S, 0.012 * S]
    ];

    const palmLeafletPts = [
        [0.0, 0.0],
        [0.016 * S, 0.042 * S],
        [0.012 * S, 0.125 * S],
        [0.0, 0.185 * S],
        [-0.012 * S, 0.125 * S],
        [-0.016 * S, 0.042 * S]
    ];

    let crownTopY = L.potRimY + L.canopyBaseH;

    if (foliageStyle === 'fiddle_fig') {
        const leafGeo = makeBeveledExtrude(fiddleLeafPts, 0.009 * S, 0.0035 * S, {
            axis: 'y', bevelSegments: 2, smoothBevel: true
        });

        const stems = [
            { tag: 'hero', pts: [[0, L.soilY - 0.04 * S, 0], [0.02 * S, L.soilY + 0.24 * S, -0.01 * S], [0.05 * S * canopySpread, L.soilY + 0.56 * S, 0.02 * S], [0.03 * S * canopySpread, L.soilY + 0.84 * S, 0.01 * S]], r: [0.026 * S, 0.020 * S, 0.014 * S, 0.009 * S] },
            { tag: 'left', pts: [[0.02 * S, L.soilY - 0.03 * S, 0.01 * S], [0.08 * S * canopySpread, L.soilY + 0.22 * S, 0.04 * S], [0.16 * S * canopySpread, L.soilY + 0.48 * S, 0.07 * S * canopySpread]], r: [0.020 * S, 0.015 * S, 0.009 * S] },
            { tag: 'right', pts: [[-0.02 * S, L.soilY - 0.03 * S, -0.01 * S], [-0.09 * S * canopySpread, L.soilY + 0.20 * S, -0.04 * S], [-0.15 * S * canopySpread, L.soilY + 0.44 * S, -0.06 * S * canopySpread]], r: [0.019 * S, 0.014 * S, 0.009 * S] },
            { tag: 'back', pts: [[-0.01 * S, L.soilY - 0.03 * S, -0.02 * S], [0.02 * S, L.soilY + 0.18 * S, -0.09 * S * canopySpread], [0.04 * S, L.soilY + 0.38 * S, -0.15 * S * canopySpread]], r: [0.017 * S, 0.012 * S, 0.008 * S] }
        ];

        stems.forEach((st) => {
            const stemMesh = markNamedPart(makeMesh(`fig_trunk_${st.tag}`, makeTaperedTube(st.pts, st.r, 12, 8), matBark));
            foliageGroup.add(stemMesh);
        });

        const leafPlacements = [
            { x: 0.03 * S * canopySpread, y: L.soilY + 0.82 * S, z: 0.01 * S, yaw: 0.2, pitch: -0.32, sc: 0.82, fresh: true },
            { x: 0.04 * S * canopySpread, y: L.soilY + 0.78 * S, z: 0.01 * S, yaw: 2.3, pitch: -0.44, sc: 0.88, fresh: true },
            { x: 0.04 * S * canopySpread, y: L.soilY + 0.72 * S, z: 0.02 * S, yaw: 4.4, pitch: -0.48, sc: 0.94, fresh: true },
            { x: 0.05 * S * canopySpread, y: L.soilY + 0.62 * S, z: 0.02 * S, yaw: 1.1, pitch: -0.58, sc: 1.05, fresh: false },
            { x: 0.05 * S * canopySpread, y: L.soilY + 0.56 * S, z: 0.02 * S, yaw: 3.3, pitch: -0.62, sc: 1.08, fresh: false },
            { x: 0.04 * S * canopySpread, y: L.soilY + 0.50 * S, z: 0.01 * S, yaw: 5.5, pitch: -0.66, sc: 1.04, fresh: false },
            { x: 0.15 * S * canopySpread, y: L.soilY + 0.47 * S, z: 0.07 * S * canopySpread, yaw: 0.65, pitch: -0.52, sc: 0.95, fresh: true },
            { x: 0.14 * S * canopySpread, y: L.soilY + 0.42 * S, z: 0.06 * S * canopySpread, yaw: 1.95, pitch: -0.68, sc: 1.06, fresh: false },
            { x: 0.11 * S * canopySpread, y: L.soilY + 0.34 * S, z: 0.05 * S * canopySpread, yaw: -0.45, pitch: -0.74, sc: 1.02, fresh: false },
            { x: -0.15 * S * canopySpread, y: L.soilY + 0.43 * S, z: -0.06 * S * canopySpread, yaw: 3.85, pitch: -0.52, sc: 0.92, fresh: true },
            { x: -0.13 * S * canopySpread, y: L.soilY + 0.37 * S, z: -0.05 * S * canopySpread, yaw: 5.05, pitch: -0.68, sc: 1.05, fresh: false },
            { x: -0.11 * S * canopySpread, y: L.soilY + 0.30 * S, z: -0.04 * S * canopySpread, yaw: 2.65, pitch: -0.76, sc: 0.98, fresh: false },
            { x: 0.04 * S, y: L.soilY + 0.38 * S, z: -0.14 * S * canopySpread, yaw: 2.95, pitch: -0.56, sc: 0.94, fresh: true },
            { x: 0.03 * S, y: L.soilY + 0.32 * S, z: -0.12 * S * canopySpread, yaw: 4.15, pitch: -0.72, sc: 1.04, fresh: false },
            { x: 0.02 * S, y: L.soilY + 0.25 * S, z: 0.01 * S, yaw: 0.12, pitch: -0.78, sc: 0.96, fresh: false },
            { x: -0.02 * S, y: L.soilY + 0.24 * S, z: 0.03 * S, yaw: 5.85, pitch: -0.76, sc: 0.90, fresh: false }
        ];

        leafPlacements.forEach((lp, idx) => {
            const g = makeGroup(`fig_leaf_node_${idx}`);
            g.position.set(lp.x, lp.y, lp.z);
            g.rotation.set(0, lp.yaw, 0);
            const tilt = makeGroup(`fig_leaf_tilt_${idx}`);
            tilt.rotation.set(lp.pitch + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.10);
            const petiole = makeMesh(`fig_petiole_${idx}`, makeTaperedTube([[0, 0, -0.012 * S], [0, 0.018 * S, 0.048 * S]], [0.007 * S, 0.004 * S], 6, 6), matBark);
            const blade = makeMesh(`fig_leaf_${idx}`, leafGeo, lp.fresh ? matLeafFresh : matLeafDark);
            blade.scale.set(lp.sc * canopySpread, lp.sc, lp.sc * canopySpread);
            blade.position.set(0, 0.016 * S, 0.038 * S);
            tilt.add(petiole, blade);
            g.add(tilt);
            foliageGroup.add(g);
        });
        leafGeo.dispose();
        crownTopY = L.soilY + 1.02 * S;
    } else if (foliageStyle === 'monstera_lush') {
        const leafGeo = makeBeveledExtrude(monsteraLeafPts, 0.009 * S, 0.0035 * S, {
            axis: 'y', bevelSegments: 2, smoothBevel: true
        });

        const poleH = 0.62 * S;
        const poleGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.026 * S, poleH - 0.015 * S], [0.018 * S, poleH], [0, poleH]
        ], 12);
        const mossPole = markNamedPart(makeMesh('monstera_coir_pole', poleGeo, matBark));
        mossPole.position.set(-0.02 * S, L.soilY - 0.03 * S, -0.03 * S);
        mossPole.rotation.set(-0.04, 0, 0.03);
        foliageGroup.add(mossPole);
        poleGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const bandY = L.soilY + (0.15 + b * 0.16) * S;
            const bPts = [];
            for (let k = 0; k < 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                bPts.push([-0.02 * S + Math.cos(a) * 0.031 * S, bandY, -0.03 * S + Math.sin(a) * 0.031 * S]);
            }
            const tie = makeMesh(`monstera_pole_tie_${b}`, makeTaperedTube(bPts, 0.004 * S, 14, 6, { closed: true }), matBrass);
            foliageGroup.add(tie);
        }

        const frondCount = 13;
        for (let i = 0; i < frondCount; i++) {
            const tier = i < 4 ? 2 : i < 9 ? 1 : 0;
            const ang = (i * 2.39996) + (rand() - 0.5) * 0.18;
            const reach = (tier === 2 ? 0.14 : tier === 1 ? 0.24 : 0.30) * S * canopySpread;
            const tipY = L.soilY + (tier === 2 ? 0.62 : tier === 1 ? 0.44 : 0.27) * S + (rand() - 0.5) * 0.04 * S;
            const midR = reach * 0.52;
            const midY = tipY + 0.06 * S;
            const sx = Math.sin(ang), cz = Math.cos(ang);

            const petiole = makeMesh(`monstera_petiole_${i}`, makeTaperedTube([
                [sx * 0.015 * S, L.soilY - 0.02 * S, cz * 0.015 * S],
                [sx * midR, midY, cz * midR],
                [sx * reach, tipY, cz * reach]
            ], [0.012 * S, 0.008 * S, 0.005 * S], 10, 6), tier === 2 ? matLeafFresh : matLeafDark);
            foliageGroup.add(petiole);

            const leafNode = makeGroup(`monstera_leaf_node_${i}`);
            leafNode.position.set(sx * reach, tipY, cz * reach);
            leafNode.rotation.set(0, ang, 0);
            const blade = makeMesh(`monstera_leaf_${i}`, leafGeo, tier === 2 ? matLeafFresh : matLeafDark);
            const sc = (tier === 2 ? 0.78 : tier === 1 ? 0.96 : 1.06) * canopySpread;
            blade.scale.set(sc, 1.0, sc);
            blade.rotation.set(tier === 2 ? 0.35 : tier === 1 ? 0.62 : 0.85, 0, (rand() - 0.5) * 0.14);
            leafNode.add(blade);
            foliageGroup.add(leafNode);
        }
        leafGeo.dispose();
        crownTopY = L.soilY + 0.86 * S;
    } else {
        const leafletGeo = makeBeveledExtrude(palmLeafletPts, 0.005 * S, 0.0018 * S, {
            axis: 'y', bevelSegments: 1, smoothBevel: true
        });
        const frondCount = 8;
        for (let f = 0; f < frondCount; f++) {
            const isUpper = f < 3;
            const ang = (f * (Math.PI * 2 / frondCount)) + (isUpper ? 0.35 : 0.0);
            const span = (isUpper ? 0.36 : 0.48) * S * canopySpread;
            const peakH = (isUpper ? 0.76 : 0.58) * S;
            const endH = (isUpper ? 0.54 : 0.34) * S;

            const frondGroup = makeGroup(`palm_frond_${f}`);
            frondGroup.position.set(0, L.soilY - 0.02 * S, 0);
            frondGroup.rotation.set(0, ang, 0);

            const rachisPts = [
                [0, 0, 0],
                [0, peakH * 0.55, span * 0.24],
                [0, peakH, span * 0.62],
                [0, endH, span]
            ];
            const rachis = markNamedPart(makeMesh(`palm_rachis_${f}`, makeTaperedTube(rachisPts, [0.011 * S, 0.008 * S, 0.005 * S, 0.0025 * S], 12, 6), matBark));
            frondGroup.add(rachis);

            const pairCount = 5;
            for (let p = 0; p < pairCount; p++) {
                const u = 0.28 + (p / (pairCount - 1)) * 0.66;
                const zPos = span * u;
                const yPos = peakH * Math.sin(u * Math.PI * 0.78) + (1 - u) * 0.08 * S;
                const leafSc = (0.72 + Math.sin(u * Math.PI) * 0.42) * canopySpread;
                for (const sgn of [-1, 1]) {
                    const lf = makeMesh(`palm_leaflet_${f}_${p}_${sgn > 0 ? 'l' : 'r'}`, leafletGeo, isUpper ? matLeafFresh : matLeafDark);
                    lf.position.set(sgn * 0.004 * S, yPos, zPos);
                    lf.rotation.set(0.32 + u * 0.35, sgn * (0.95 - u * 0.25), sgn * -0.18);
                    lf.scale.set(leafSc, 1.0, leafSc);
                    frondGroup.add(lf);
                }
            }
            foliageGroup.add(frondGroup);
        }
        leafletGeo.dispose();
        crownTopY = L.soilY + 0.88 * S;
    }

    addSocket('top_stack', animGroup, [0, crownTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(baseGroup, { name: 'col_planter_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(foliageGroup, { name: 'col_foliage_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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