// Asset: haystack_mound | Pack: farm | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'haystack_mound',
    name: 'Haystack Mound',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['farm_tile', 'harvest_prop', 'night_lantern'],
    sceneTags: ['farm', 'haystack', 'mound', 'harvest', 'rural', 'straw', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'golden_harvest', options: ['golden_harvest', 'autumn_amber', 'frost_meadow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moundHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.20, max: 1.95, step: 0.15 },
        moundRadius: { type: 'number', group: 'proportion', default: 0.68, min: 0.56, max: 0.78, step: 0.04 },
        hasFarmProps: { type: 'boolean', group: 'structure', default: true },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Harvest Mound', values: { season: 'golden_harvest', accentColor: '', moundHeight: 1.55, moundRadius: 0.68, hasFarmProps: true, hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Compact Field Stack', values: { season: 'golden_harvest', accentColor: '', moundHeight: 1.20, moundRadius: 0.56, hasFarmProps: false, hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'Grand Autumn Haystack', values: { season: 'autumn_amber', accentColor: '', moundHeight: 1.95, moundRadius: 0.78, hasFarmProps: true, hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Harvest', values: { season: 'autumn_amber', accentColor: '#FF9E2C', moundHeight: 1.65, moundRadius: 0.70, hasFarmProps: true, hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Tall Frost Beacon Stack', values: { season: 'frost_meadow', accentColor: '#7BD8FF', moundHeight: 1.80, moundRadius: 0.62, hasFarmProps: false, hasLanternPost: true, nightMode: false } }
    },
    relatedAssets: ['wooden_barn_shed', 'farm_windmill_tower', 'harvest_grain_cart', 'scarecrow_crop_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['golden_harvest', 'autumn_amber', 'frost_meadow'], 'golden_harvest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moundHeight = clamp(options.moundHeight, 1.20, 1.95, 1.55);
    const moundRadius = clamp(options.moundRadius, 0.56, 0.78, 0.68);
    const hasFarmProps = options.hasFarmProps !== undefined ? Boolean(options.hasFarmProps) : true;
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, moundHeight, moundRadius, hasFarmProps, hasLanternPost, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        golden_harvest: {
            hayMain: '#E2B857', hayAccent: '#CFA03E', soil: '#7C5A3C', cobble: '#7A828E',
            grass: '#5EA846', grassTip: '#9CD263', wood: '#8B5E38', woodDark: '#5E3C22',
            rope: '#A88252', pumpkin: '#E87A24', glow: '#FF9E2C'
        },
        autumn_amber: {
            hayMain: '#D89A42', hayAccent: '#BA782E', soil: '#6D4A32', cobble: '#6F727A',
            grass: '#9E8A38', grassTip: '#D4A84C', wood: '#7D4E2D', woodDark: '#52321C',
            rope: '#997044', pumpkin: '#D95D24', glow: '#FF9E2C'
        },
        frost_meadow: {
            hayMain: '#DFCFA0', hayAccent: '#C4B382', soil: '#6E6964', cobble: '#8894A2',
            grass: '#6F9982', grassTip: '#D4E6EE', wood: '#7E6552', woodDark: '#524236',
            rope: '#9B8972', pumpkin: '#D88246', glow: '#7BD8FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.golden_harvest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileH: 0.10,
        tileD: 2.0,
        moundBaseY: 0.085,
        moundH: moundHeight,
        rMound: moundRadius,
        rApron: Math.min(0.88, moundRadius + 0.15),
        apronH: 0.065,
        hayScaleX: 1.03,
        hayScaleZ: 0.97,
        crownH: 0.24,
        rCrown: moundRadius * 0.24,
        baleW: 0.36,
        baleH: 0.22,
        baleD: 0.25,
        rWheel: 0.32,
        rPumpkin: 0.135,
        postH: Math.min(1.52, moundHeight * 0.88)
    });

    const matSoil = makeMat('mat_farm_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCobble = makeMat('mat_farm_cobble', 'stone_mineral', {
        color: pal.cobble, roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const matHayMain = makeMat('mat_hay_main', 'primary_surface', {
        color: pal.hayMain, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', aoBottom: 0.62, aoTop: 1.04
    });
    const matHayAccent = makeMat('mat_hay_accent', 'secondary_trim', {
        color: pal.hayAccent, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoBottom: 0.58, aoTop: 1.04
    });
    const matRope = makeMat('mat_hay_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matWood = makeMat('mat_farm_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark'
    });
    const matWoodDark = makeMat('mat_farm_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood'
    });
    const matPumpkin = makeMat('mat_harvest_pumpkin', 'organic_skin', {
        color: pal.pumpkin, roughness: 0.44, metalness: 0.04
    });
    const matIron = makeMat('mat_farm_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_farm_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matGrass = makeMat('mat_farm_grass', 'primary_surface', {
        color: '#FFFFFF', roughness: 0.84, metalness: 0.02, alphaTest: 0.35, side: THREE.DoubleSide,
        map: makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: pal.grass, tipColor: pal.grassTip }),
        aoBottom: 0.48, aoTop: 1.04
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E8F4FA', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.golden_harvest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_farm_soil) matByName.mat_farm_soil.color.set(p.soil);
        if (matByName.mat_farm_cobble) matByName.mat_farm_cobble.color.set(p.cobble);
        if (matByName.mat_hay_main) matByName.mat_hay_main.color.set(p.hayMain);
        if (matByName.mat_hay_accent) matByName.mat_hay_accent.color.set(p.hayAccent);
        if (matByName.mat_hay_rope) matByName.mat_hay_rope.color.set(p.rope);
        if (matByName.mat_farm_wood) matByName.mat_farm_wood.color.set(p.wood);
        if (matByName.mat_farm_wood_dark) matByName.mat_farm_wood_dark.color.set(p.woodDark);
        if (matByName.mat_harvest_pumpkin) matByName.mat_harvest_pumpkin.color.set(p.pumpkin);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    const tileBase = markNamedPart(makeMesh(
        'farm_tile_plinth',
        makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.032, 2, 2.5),
        matSoil
    ));
    tileBase.position.set(0, L.tileH * 0.5, 0);
    animGroup.add(tileBase);

    const apronGeo = makeLatheProfile([
        [0, 0],
        [L.rApron, 0],
        [L.rApron * 0.96, L.apronH * 0.45],
        [L.rApron * 0.78, L.apronH * 0.92],
        [0, L.apronH]
    ], 22, [1.02, 1.0, 0.98]);
    const soilApron = markNamedPart(makeMesh('farm_soil_apron', apronGeo, matSoil));
    soilApron.position.set(0, L.moundBaseY, 0);
    animGroup.add(soilApron);

    const evalHayProfileR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t < 0.14) return L.rMound * (0.94 + 0.08 * Math.sin((t / 0.14) * Math.PI * 0.5));
        if (t < 0.42) return L.rMound * (1.02 - 0.08 * ((t - 0.14) / 0.28));
        if (t < 0.74) return L.rMound * (0.94 - 0.34 * Math.pow((t - 0.42) / 0.32, 1.15));
        return L.rMound * (0.60 * Math.pow(1 - (t - 0.74) / 0.26, 0.72));
    };

    const hayProfilePts = [[0, 0]];
    const haySteps = 14;
    for (let i = 0; i <= haySteps; i++) {
        const u = i / haySteps;
        const r = i === haySteps ? 0.06 * L.rMound : evalHayProfileR(u);
        hayProfilePts.push([r, u * L.moundH]);
    }
    hayProfilePts.push([0, L.moundH + 0.015]);

    const hayCoreGeo = makeLatheProfile(hayProfilePts, 24, [L.hayScaleX, 1.0, L.hayScaleZ]);
    const hayCore = markNamedPart(makeMesh('haystack_core_body', hayCoreGeo, matHayMain));
    hayCore.position.set(0, L.moundBaseY + 0.015, 0);
    animGroup.add(hayCore);

    const lobeCount = 7;
    for (let i = 0; i < lobeCount; i++) {
        const ang = (i / lobeCount) * Math.PI * 2 + 0.28;
        const isUpper = i % 2 === 1;
        const uY = isUpper ? 0.36 : 0.14;
        const rAttach = evalHayProfileR(uY) * (isUpper ? 0.74 : 0.78);
        const rLobe = L.rMound * (isUpper ? 0.28 : 0.34);
        const lobeGeo = makeSmoothBlob(rLobe, {
            wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.2,
            scaleX: 1.18, scaleY: 0.72, scaleZ: 1.08, seed: 31 + i * 17
        });
        const lobe = makeMesh(`hay_sheaf_lobe_${i + 1}`, lobeGeo, i % 3 === 0 ? matHayAccent : matHayMain);
        lobe.position.set(
            Math.cos(ang) * rAttach * L.hayScaleX,
            L.moundBaseY + uY * L.moundH + 0.06,
            Math.sin(ang) * rAttach * L.hayScaleZ
        );
        lobe.rotation.set((rand() - 0.5) * 0.12, -ang, (rand() - 0.5) * 0.12);
        animGroup.add(lobe);
    }

    const hayBaseWorldY = L.moundBaseY + 0.015;
    const ropeBands = [
        { name: 'hay_cinch_rope_low', y0: hayBaseWorldY + L.moundH * 0.28, y1: hayBaseWorldY + L.moundH * 0.34, startDeg: 15 },
        { name: 'hay_cinch_rope_high', y0: hayBaseWorldY + L.moundH * 0.62, y1: hayBaseWorldY + L.moundH * 0.68, startDeg: 110 }
    ];
    for (const band of ropeBands) {
        const ropeGeo = wrapRibbonOnSurface(
            (y) => {
                const u = (y - hayBaseWorldY) / L.moundH;
                return evalHayProfileR(u) * 1.035;
            },
            band.y0,
            band.y1,
            { turns: 1.15, samples: 34, thickness: 0.032, width: 0.042, embed: 0.010, startDeg: band.startDeg, profile: 'round' }
        );
        const ropeMesh = markNamedPart(makeMesh(band.name, ropeGeo, matRope));
        animGroup.add(ropeMesh);
    }

    const knotY = hayBaseWorldY + L.moundH * 0.31;
    const rKnot = evalHayProfileR(0.31) * 1.04;
    const knotMesh = makeMesh('hay_rope_knot', makeSmoothBlob(0.052, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.9, seed: 77 }), matRope);
    knotMesh.position.set(-Math.sin(0.55) * rKnot, knotY, Math.cos(0.55) * rKnot);
    animGroup.add(knotMesh);

    const crownGroupY = hayBaseWorldY + L.moundH - 0.04;
    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rCrown * 1.12, 0.02],
        [L.rCrown * 0.56, L.crownH * 0.38],
        [L.rCrown * 1.24, L.crownH * 0.88],
        [L.rCrown * 0.68, L.crownH],
        [0, L.crownH * 0.94]
    ], 16);
    const crownSheaf = markNamedPart(makeMesh('haystack_crown_sheaf', crownGeo, matHayAccent));
    crownSheaf.position.set(0, crownGroupY, 0);
    crownSheaf.rotation.set(0.05, 0.25, -0.07);
    animGroup.add(crownSheaf);

    const crownTieGeo = wrapRibbonOnSurface(L.rCrown * 0.64, crownGroupY + L.crownH * 0.32, crownGroupY + L.crownH * 0.42, {
        turns: 1.25, samples: 20, thickness: 0.024, width: 0.030, embed: 0.008, profile: 'round'
    });
    const crownTie = makeMesh('haystack_crown_tie', crownTieGeo, matRope);
    animGroup.add(crownTie);

    const cobbleSpecs = [
        { x: -0.76, z: 0.14, r: 0.085, sx: 1.25, sy: 0.58, sz: 0.95, s: 11 },
        { x: 0.78, z: -0.22, r: 0.075, sx: 1.15, sy: 0.54, sz: 1.10, s: 23 },
        { x: 0.18, z: -0.78, r: 0.082, sx: 1.30, sy: 0.52, sz: 0.88, s: 37 },
        { x: -0.14, z: 0.80, r: 0.072, sx: 1.10, sy: 0.50, sz: 1.22, s: 49 }
    ];
    for (let i = 0; i < cobbleSpecs.length; i++) {
        const c = cobbleSpecs[i];
        const cobble = makeMesh(
            `farm_apron_cobble_${i + 1}`,
            makeSmoothBlob(c.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.s }),
            matCobble
        );
        cobble.position.set(c.x, L.tileH + c.r * c.sy * 0.35, c.z);
        cobble.rotation.y = rand() * Math.PI * 2;
        animGroup.add(cobble);
    }

    const grassSpots = [
        [-0.78, -0.58, 0.24, 0.22],
        [0.76, -0.68, 0.22, 0.20],
        [-0.24, 0.78, 0.20, 0.18],
        [0.28, 0.76, 0.22, 0.19]
    ];
    for (let i = 0; i < grassSpots.length; i++) {
        const [gx, gz, gw, gh] = grassSpots[i];
        const tuft = makeGroundFoliageClump(`farm_straw_tuft_${i + 1}`, matGrass, {
            blades: 6, width: gw, height: gh, tiltDeg: 28, shadow: false
        });
        tuft.position.set(gx, L.tileH - 0.01, gz);
        tuft.rotation.y = i * 1.35 + 0.4;
        animGroup.add(tuft);
    }

    if (hasFarmProps) {
        const baleConfigs = [
            { id: 'front_l', x: -0.58, y: L.tileH + L.baleH * 0.5 - 0.01, z: 0.48, ry: 0.42 },
            { id: 'rear_r', x: 0.58, y: L.tileH + L.baleH * 0.5 - 0.01, z: -0.50, ry: -0.52 }
        ];
        const baleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baleW, L.baleH, L.baleD, 0.036, 2, 2.35));
        const strapGeo = makeRoundedBox(0.028, L.baleH + 0.016, L.baleD + 0.016, 0.008, 1, 2.5);
        for (const bc of baleConfigs) {
            const bale = markNamedPart(makeMesh(`mini_hay_bale_${bc.id}`, baleGeo, matHayAccent));
            bale.position.set(bc.x, bc.y, bc.z);
            bale.rotation.y = bc.ry;
            animGroup.add(bale);
            for (const sx of [-0.095, 0.095]) {
                const strap = makeMesh(`bale_twine_${bc.id}_${sx > 0 ? 'l' : 'r'}`, strapGeo, matRope);
                strap.position.set(
                    bc.x + Math.cos(bc.ry) * sx,
                    bc.y,
                    bc.z - Math.sin(bc.ry) * sx
                );
                strap.rotation.y = bc.ry;
                animGroup.add(strap);
            }
        }
        baleGeo.dispose();
        strapGeo.dispose();

        const forkBase = [0.34, hayBaseWorldY + L.moundH * 0.34, 0.30];
        const forkTop = [0.74, hayBaseWorldY + Math.min(L.moundH + 0.16, 1.72), 0.52];
        const handleGeo = makeTaperedTube([forkBase, forkTop], [0.022, 0.019], 10, 8);
        const forkHandle = markNamedPart(makeMesh('pitchfork_handle', handleGeo, matWood));
        animGroup.add(forkHandle);

        const forkDir = new THREE.Vector3(
            forkTop[0] - forkBase[0],
            forkTop[1] - forkBase[1],
            forkTop[2] - forkBase[2]
        ).normalize();
        const ferrulePos = new THREE.Vector3(...forkBase).addScaledVector(forkDir, 0.14);
        const ferruleEnd = new THREE.Vector3(...forkBase).addScaledVector(forkDir, -0.02);
        makeStrutBetween(
            'pitchfork_ferrule',
            [ferruleEnd.x, ferruleEnd.y, ferruleEnd.z],
            [ferrulePos.x, ferrulePos.y, ferrulePos.z],
            [0.028, 0.025],
            matIron,
            { parent: animGroup, embed: 0.01, radialSeg: 10 }
        );

        const sideAxis = new THREE.Vector3(0, 1, 0).cross(forkDir).normalize();
        const barL = new THREE.Vector3(...forkBase).addScaledVector(sideAxis, -0.105);
        const barR = new THREE.Vector3(...forkBase).addScaledVector(sideAxis, 0.105);
        makeStrutBetween(
            'pitchfork_crossbar',
            [barL.x, barL.y, barL.z],
            [barR.x, barR.y, barR.z],
            0.015,
            matIron,
            { parent: animGroup, embed: 0.012, radialSeg: 8 }
        );
        for (let t = -1; t <= 1; t++) {
            const tStart = new THREE.Vector3(...forkBase).addScaledVector(sideAxis, t * 0.092);
            const tMid = tStart.clone().addScaledVector(forkDir, -0.11);
            const tTip = tStart.clone().addScaledVector(forkDir, -0.22);
            const tineMesh = makeMesh(
                `pitchfork_tine_${t + 2}`,
                makeTaperedTube([[tStart.x, tStart.y, tStart.z], [tMid.x, tMid.y, tMid.z], [tTip.x, tTip.y, tTip.z]], [0.011, 0.008, 0.003], 8, 6),
                matIron
            );
            animGroup.add(tineMesh);
        }

        const wheelCenter = [-0.30, L.tileH + L.rWheel * 0.90, -0.62];
        const wheelGroup = new THREE.Group();
        wheelGroup.name = 'leaning_cart_wheel';
        wheelGroup.position.set(wheelCenter[0], wheelCenter[1], wheelCenter[2]);
        wheelGroup.rotation.set(-0.28, -0.32, 0.04);
        animGroup.add(wheelGroup);

        const rimPts = [];
        const rimSegs = 20;
        for (let i = 0; i <= rimSegs; i++) {
            const a = (i / rimSegs) * Math.PI * 2;
            rimPts.push([Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel, 0]);
        }
        const wheelRim = markNamedPart(makeMesh(
            'cart_wheel_rim',
            makeTaperedTube(rimPts, 0.032, 24, 8, { closed: true }),
            matWoodDark
        ));
        wheelGroup.add(wheelRim);

        const wheelTire = makeMesh(
            'cart_wheel_iron_band',
            makeTaperedTube(rimPts.map((p) => [p[0] * 1.07, p[1] * 1.07, 0]), 0.014, 24, 6, { closed: true }),
            matIron
        );
        wheelGroup.add(wheelTire);

        const hubGeo = makeLatheProfile([
            [0, -0.055], [0.068, -0.055], [0.078, 0], [0.068, 0.055], [0, 0.055]
        ], 12);
        const wheelHub = makeMesh('cart_wheel_hub', hubGeo, matWood);
        wheelHub.rotation.x = Math.PI * 0.5;
        wheelGroup.add(wheelHub);

        for (let s = 0; s < 6; s++) {
            const sa = (s / 6) * Math.PI * 2;
            makeStrutBetween(
                `cart_wheel_spoke_${s + 1}`,
                [0, 0, 0],
                [Math.cos(sa) * (L.rWheel - 0.01), Math.sin(sa) * (L.rWheel - 0.01), 0],
                0.015,
                matWood,
                { parent: wheelGroup, embed: 0.015, radialSeg: 6 }
            );
        }

        const pumpkinPts = [
            [0, 0], [L.rPumpkin * 0.55, 0.008], [L.rPumpkin, L.rPumpkin * 0.42],
            [L.rPumpkin * 1.04, L.rPumpkin * 0.78], [L.rPumpkin * 0.72, L.rPumpkin * 1.24],
            [L.rPumpkin * 0.28, L.rPumpkin * 1.38], [0, L.rPumpkin * 1.30]
        ];
        const pumpkin = markNamedPart(makeMesh('harvest_pumpkin', makeLatheProfile(pumpkinPts, 14, [1.06, 1.0, 0.96]), matPumpkin));
        pumpkin.position.set(0.42, L.tileH - 0.012, 0.64);
        pumpkin.rotation.y = 0.6;
        animGroup.add(pumpkin);

        const stemMesh = makeMesh(
            'harvest_pumpkin_stem',
            makeTaperedTube([[0.42, L.tileH + L.rPumpkin * 1.24, 0.64], [0.43, L.tileH + L.rPumpkin * 1.56, 0.62], [0.47, L.tileH + L.rPumpkin * 1.68, 0.59]], [0.024, 0.017, 0.012], 8, 6),
            matWoodDark
        );
        animGroup.add(stemMesh);
    }

    if (hasLanternPost) {
        const postX = 0.68;
        const postZ = 0.54;
        const postBaseY = L.tileH - 0.02;
        const postCollar = makeMesh('lantern_post_collar', makeRoundedBox(0.16, 0.12, 0.16, 0.024, 1, 2.5), matCobble);
        postCollar.position.set(postX, L.tileH + 0.04, postZ);
        animGroup.add(postCollar);

        const postMesh = markNamedPart(makeMesh(
            'farm_lantern_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.postH, 0.095, 0.018, 2, 2.45, 0.88)),
            matWood
        ));
        postMesh.position.set(postX, postBaseY + L.postH * 0.5, postZ);
        animGroup.add(postMesh);

        const armY = postBaseY + L.postH - 0.08;
        const hangX = postX - 0.18;
        const hangZ = postZ + 0.12;
        makeStrutBetween('lantern_arm_top', [postX, armY, postZ], [hangX, armY + 0.04, hangZ], 0.024, matWoodDark, { parent: animGroup, embed: 0.025, radialSeg: 8 });
        makeStrutBetween('lantern_arm_brace', [postX, armY - 0.22, postZ], [postX - 0.11, armY + 0.01, postZ + 0.07], 0.018, matWoodDark, { parent: animGroup, embed: 0.02, radialSeg: 6 });

        const lantTopY = armY - 0.08;
        makeStrutBetween('lantern_hang_chain', [hangX, armY + 0.03, hangZ], [hangX, lantTopY + 0.02, hangZ], 0.009, matIron, { parent: animGroup, embed: 0.012, radialSeg: 6 });

        const lantCapGeo = makeLatheProfile([
            [0, 0], [0.092, 0], [0.066, 0.048], [0.024, 0.072], [0, 0.080]
        ], 10);
        const lantCap = markNamedPart(makeMesh('farm_lantern_cap', lantCapGeo, matIron));
        lantCap.position.set(hangX, lantTopY - 0.055, hangZ);
        animGroup.add(lantCap);

        const lantBodyH = 0.145;
        const lantMidY = lantTopY - 0.055 - lantBodyH * 0.5;
        const lantGlass = makeMesh('farm_lantern_glass', makeRoundedBox(0.115, lantBodyH, 0.115, 0.018, 1, 2.5), matGlass, false);
        lantGlass.position.set(hangX, lantMidY, hangZ);
        animGroup.add(lantGlass);

        const lantCore = markNamedPart(makeMesh('farm_lantern_core', makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.35, seed: 91 }), matGlow, false));
        lantCore.position.set(hangX, lantMidY - 0.01, hangZ);
        animGroup.add(lantCore);

        const lantBase = makeMesh('farm_lantern_base', makeRoundedBox(0.135, 0.036, 0.135, 0.012, 1, 2.5), matIron);
        lantBase.position.set(hangX, lantMidY - lantBodyH * 0.5 - 0.012, hangZ);
        animGroup.add(lantBase);

        for (const sx of [-0.052, 0.052]) {
            for (const sz of [-0.052, 0.052]) {
                makeStrutBetween(
                    `lantern_cage_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [hangX + sx, lantMidY - lantBodyH * 0.5, hangZ + sz],
                    [hangX + sx, lantMidY + lantBodyH * 0.5, hangZ + sz],
                    0.007,
                    matBrass,
                    { parent: animGroup, embed: 0.01, radialSeg: 6 }
                );
            }
        }

        const signX = -0.64;
        const signZ = 0.72;
        const signStake = makeMesh('harvest_sign_stake', makeRoundedBox(0.055, 0.48, 0.055, 0.012, 1, 2.5), matWoodDark);
        signStake.position.set(signX, L.tileH + 0.22, signZ);
        signStake.rotation.y = 0.26;
        animGroup.add(signStake);

        const signBoard = markNamedPart(makeMesh('harvest_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.22, 0.042, 0.012, 2, 2.5)), matWood));
        signBoard.position.set(signX, L.tileH + 0.38, signZ + 0.022);
        signBoard.rotation.y = 0.26;
        animGroup.add(signBoard);

        const badgeMat = makeCanvasDecal('mat_harvest_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5E3C22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E2B857';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#F2CF6B';
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.5, h * 0.42, w * 0.16, h * 0.12, -0.35, 0, Math.PI * 2);
            ctx2d.ellipse(w * 0.5, h * 0.42, w * 0.16, h * 0.12, 0.35, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HARVEST', w * 0.5, h * 0.76, w * 0.80);
        }, { width: 512, height: 320, roughness: 0.48, metalness: 0.06, transparent: false });
        mountSurfaceDecal('harvest_sign_face', signBoard, badgeMat, [0.27, 0.17], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [0, L.tileH, 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownGroupY + L.crownH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.tileH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_farm_tile_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.tileH * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.tileH * 0.5, L.tileD * 0.5],
        layer: 'terrain'
    });
    addAutoCollider([hayCore, crownSheaf], {
        name: 'col_haystack_mound',
        type: 'capsule',
        parentNode: animGroup,
        axis: 'y',
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}