// Asset: bird_of_paradise_plant | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Strelitzia reginae (Bird of Paradise) with sculpted fan paddle leaves,
// crane-beak spathes, flame sepal crowns, cobalt arrow tongues, and switchable ceramic planter / volcanic plinth.

export const meta = {
    id: 'bird_of_paradise_plant',
    name: 'Bird of Paradise Plant',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_decor', 'night_glow', 'equippable_sockets'],
    sceneTags: ['plant', 'tropical', 'bird_of_paradise', 'strelitzia', 'flower', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reginae_orange', options: ['reginae_orange', 'mandela_gold', 'tropical_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        leafCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        bloomCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasCeramicPlanter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Reginae',
            values: { colorway: 'reginae_orange', accentColor: '', leafCount: 7, bloomCount: 3, hasCeramicPlanter: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Sapling',
            values: { colorway: 'reginae_orange', accentColor: '', leafCount: 5, bloomCount: 1, hasCeramicPlanter: true, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Mandela Grand Bush',
            values: { colorway: 'mandela_gold', accentColor: '', leafCount: 9, bloomCount: 5, hasCeramicPlanter: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Firefly Bloom Night',
            values: { colorway: 'tropical_coral', accentColor: '#FF9E2C', leafCount: 7, bloomCount: 4, hasCeramicPlanter: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Volcanic Mound',
            values: { colorway: 'mandela_gold', accentColor: '', leafCount: 7, bloomCount: 3, hasCeramicPlanter: false, nightMode: false, scale: 1.1 }
        }
    },
    relatedAssets: ['monstera_deliciosa_plant', 'tropical_palm_cluster', 'hibiscus_planter_box', 'bamboo_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reginae_orange', 'mandela_gold', 'tropical_coral'], 'reginae_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const leafCount = clampInt(options.leafCount, 5, 9, 7);
    const bloomCount = clampInt(options.bloomCount, 1, 5, 3);
    const hasCeramicPlanter = options.hasCeramicPlanter !== undefined ? Boolean(options.hasCeramicPlanter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, leafCount, bloomCount, hasCeramicPlanter, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        reginae_orange: {
            pot: '#C66A46', saucer: '#A85435', leaf: '#2E8248', leafAlt: '#3B9A54',
            midrib: '#79BE5B', spathe: '#4B7F46', sepal: '#F47B20', tongue: '#2B62D6',
            glow: '#FFB833', soil: '#4D3B2E', rock: '#6C737D', moss: '#4E9A44'
        },
        mandela_gold: {
            pot: '#EAE0CE', saucer: '#CFC2AC', leaf: '#297644', leafAlt: '#388F52',
            midrib: '#8BC95E', spathe: '#5A8544', sepal: '#F4BC2A', tongue: '#2658C4',
            glow: '#FFE055', soil: '#4B3A2C', rock: '#697078', moss: '#529C46'
        },
        tropical_coral: {
            pot: '#47505C', saucer: '#353C46', leaf: '#267A52', leafAlt: '#339464',
            midrib: '#72BE74', spathe: '#7C3E58', sepal: '#EC524B', tongue: '#2288CE',
            glow: '#FF9E2C', soil: '#45352B', rock: '#5A616C', moss: '#3E8E52'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.reginae_orange;
    const sepalHex = resolveHex(accentColor, pal.sepal);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        leafCount,
        bloomCount,
        saucerH: 0.048 * S,
        rSaucerTop: 0.245 * S,
        rSaucerBot: 0.195 * S,
        potH: 0.34 * S,
        rPotBot: 0.168 * S,
        rPotBelly: 0.232 * S,
        rPotTop: 0.218 * S,
        rPotRim: 0.236 * S,
        moundH: 0.18 * S,
        rMound: 0.30 * S,
        rosetteY: (hasCeramicPlanter ? 0.355 : 0.165) * S,
        rRosette: 0.078 * S,
        leafSpanMin: 0.56 * S,
        leafSpanMax: 0.84 * S,
        bladeLenMin: 0.34 * S,
        bladeLenMax: 0.48 * S,
        bladeHalfW: 0.095 * S,
        bloomHMin: 0.78 * S,
        bloomHMax: 1.06 * S,
        spatheLen: 0.21 * S,
        sepalLen: 0.155 * S,
        tongueLen: 0.125 * S
    });

    const matPot = makeMat('mat_bop_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.42, metalness: 0.04, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matSaucer = makeMat('mat_bop_saucer', 'secondary_trim', {
        color: pal.saucer, roughness: 0.54, metalness: 0.03, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_bop_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSoil = makeMat('mat_bop_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm'
    });
    const matRock = makeMat('mat_bop_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03, aoMode: 'cool'
    });
    const matMoss = makeMat('mat_bop_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matStake = makeMat('mat_bop_stake', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_bop_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.44, metalness: 0.03, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matLeafAlt = makeMat('mat_bop_leaf_alt', 'primary_surface', {
        color: pal.leafAlt, roughness: 0.42, metalness: 0.03, aoMode: 'warm', aoBottom: 0.66, aoTop: 1.05
    });
    const matMidrib = makeMat('mat_bop_midrib', 'secondary_trim', {
        color: pal.midrib, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matSpathe = makeMat('mat_bop_spathe', 'secondary_trim', {
        color: pal.spathe, roughness: 0.46, metalness: 0.03, aoMode: 'warm'
    });
    const matSepal = makeMat('mat_bop_sepal', 'cloth_accent', {
        color: sepalHex, roughness: 0.34, metalness: 0.04, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.06
    });
    const matTongue = makeMat('mat_bop_tongue', 'cloth_accent', {
        color: pal.tongue, roughness: 0.28, metalness: 0.06, aoMode: 'cool'
    });
    const matNectar = makeMat('mat_bop_nectar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const potEmblemMat = makeCanvasDecal('mat_bop_emblem_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx2d.fillStyle = '#2B333C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = w * 0.036;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F48B2A';
        for (let k = -1; k <= 1; k++) {
            ctx2d.save();
            ctx2d.translate(cx, cy + rad * 0.18);
            ctx2d.rotate(k * 0.42);
            ctx2d.beginPath();
            ctx2d.moveTo(0, 0);
            ctx2d.quadraticCurveTo(rad * 0.16, -rad * 0.36, 0, -rad * 0.68);
            ctx2d.quadraticCurveTo(-rad * 0.16, -rad * 0.36, 0, 0);
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = '#3B82F6';
        ctx2d.beginPath();
        ctx2d.moveTo(cx - rad * 0.24, cy + rad * 0.26);
        ctx2d.lineTo(cx + rad * 0.34, cy + rad * 0.10);
        ctx2d.lineTo(cx - rad * 0.08, cy + rad * 0.40);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reginae_orange;
        const sHex = rHex(applied.accentColor, p.sepal);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bop_pot) matByName.mat_bop_pot.color.set(p.pot);
        if (matByName.mat_bop_saucer) matByName.mat_bop_saucer.color.set(p.saucer);
        if (matByName.mat_bop_leaf) matByName.mat_bop_leaf.color.set(p.leaf);
        if (matByName.mat_bop_leaf_alt) matByName.mat_bop_leaf_alt.color.set(p.leafAlt);
        if (matByName.mat_bop_midrib) matByName.mat_bop_midrib.color.set(p.midrib);
        if (matByName.mat_bop_spathe) matByName.mat_bop_spathe.color.set(p.spathe);
        if (matByName.mat_bop_sepal) matByName.mat_bop_sepal.color.set(sHex);
        if (matByName.mat_bop_tongue) matByName.mat_bop_tongue.color.set(p.tongue);
        if (matByName.mat_bop_soil) matByName.mat_bop_soil.color.set(p.soil);
        if (matByName.mat_bop_rock) matByName.mat_bop_rock.color.set(p.rock);
        if (matByName.mat_bop_moss) matByName.mat_bop_moss.color.set(p.moss);
        if (matByName.mat_bop_nectar_glow) {
            matByName.mat_bop_nectar_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bop_nectar_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_bop_nectar_glow, gHex, 1.55);
        }
    });

    const baseGroup = makeGroup('bop_base_group');
    animGroup.add(baseGroup);

    if (hasCeramicPlanter) {
        const saucerPts = [
            [0, 0],
            [L.rSaucerBot, 0],
            [L.rSaucerTop, L.saucerH * 0.72],
            [L.rSaucerTop - 0.012 * S, L.saucerH],
            [L.rSaucerTop - 0.028 * S, L.saucerH * 0.68],
            [L.rSaucerBot - 0.022 * S, 0.016 * S],
            [0, 0.016 * S]
        ];
        const saucerMesh = markNamedPart(makeMesh('planter_saucer', makeLatheProfile(saucerPts, 24), matSaucer));
        baseGroup.add(saucerMesh);

        const potY0 = 0.014 * S;
        const potPts = [
            [0, potY0],
            [L.rPotBot, potY0],
            [L.rPotBot + 0.024 * S, potY0 + L.potH * 0.14],
            [L.rPotBelly, potY0 + L.potH * 0.56],
            [L.rPotTop, potY0 + L.potH * 0.84],
            [L.rPotRim, potY0 + L.potH * 0.90],
            [L.rPotRim, potY0 + L.potH],
            [L.rPotTop - 0.024 * S, potY0 + L.potH],
            [L.rPotTop - 0.032 * S, potY0 + L.potH * 0.86],
            [0, potY0 + L.potH * 0.86]
        ];
        const potMesh = markNamedPart(makeMesh('ceramic_planter_body', makeLatheProfile(potPts, 24), matPot));
        baseGroup.add(potMesh);

        const bandY0 = potY0 + L.potH * 0.79;
        const bandY1 = potY0 + L.potH * 0.855;
        const rBand = L.rPotTop + 0.014 * S;
        const bandPts = [
            [0, bandY0],
            [rBand - 0.004 * S, bandY0],
            [rBand, (bandY0 + bandY1) * 0.5],
            [rBand - 0.004 * S, bandY1],
            [0, bandY1]
        ];
        const brassBand = markNamedPart(makeMesh('planter_brass_collar', makeLatheProfile(bandPts, 24), matBrass));
        baseGroup.add(brassBand);

        mountSurfaceDecal('planter_botanical_emblem', potMesh, potEmblemMat, [0.135 * S, 0.135 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, -0.015 * S], conformToSurface: 'auto', parent: baseGroup
        });

        const soilMound = makeMesh('planter_soil_mound', makeSmoothBlob(L.rPotTop * 0.88, {
            wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
        }), matSoil);
        soilMound.position.set(0, L.rosetteY - 0.028 * S, 0);
        baseGroup.add(soilMound);

        for (let p = 0; p < 5; p++) {
            const ang = (p / 5) * Math.PI * 2 + 0.4;
            const dist = (0.105 + (p % 2) * 0.032) * S;
            const rPeb = (0.026 + (p % 3) * 0.007) * S;
            const peb = makeMesh(`planter_pebble_${p + 1}`, makeSmoothBlob(rPeb, {
                wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 30 + p
            }), p % 2 === 0 ? matRock : matSaucer);
            peb.position.set(Math.cos(ang) * dist, L.rosetteY - 0.002 * S, Math.sin(ang) * dist);
            peb.rotation.set((rand() - 0.5) * 0.18, ang, (rand() - 0.5) * 0.18);
            baseGroup.add(peb);
        }

        const tagGroup = makeGroup('nursery_care_tag');
        tagGroup.position.set(0.115 * S, L.rosetteY - 0.015 * S, 0.085 * S);
        tagGroup.rotation.set(0.12, 0.52, -0.14);
        const tagStick = makeMesh('care_tag_stick', makeRoundedBox(0.016 * S, 0.14 * S, 0.008 * S, 0.003 * S, 1, 2.5), matStake);
        tagStick.position.set(0, 0.055 * S, 0);
        const tagPlaque = makeMesh('care_tag_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.012 * S, 0.005 * S, 2, 2.4)), matBrass);
        tagPlaque.position.set(0, 0.122 * S, 0);
        tagGroup.add(tagStick, tagPlaque);
        baseGroup.add(tagGroup);
    } else {
        const moundPts = [
            [0, 0],
            [L.rMound, 0],
            [L.rMound * 0.96, L.moundH * 0.42],
            [L.rMound * 0.78, L.moundH * 0.84],
            [L.rMound * 0.42, L.moundH],
            [0, L.moundH * 1.04]
        ];
        const earthPlinth = markNamedPart(makeMesh('tropical_earth_plinth', makeLatheProfile(moundPts, 20), matSoil));
        baseGroup.add(earthPlinth);

        const rockSpecs = [
            { x: -0.17 * S, z: 0.12 * S, r: 0.095 * S, sy: 0.68, seed: 41 },
            { x: 0.19 * S, z: 0.08 * S, r: 0.082 * S, sy: 0.74, seed: 42 },
            { x: 0.02 * S, z: -0.19 * S, r: 0.105 * S, sy: 0.78, seed: 43 }
        ];
        rockSpecs.forEach((rs, idx) => {
            const rawRock = makeSmoothBlob(rs.r, { wSeg: 9, hSeg: 7, amp: 0.18, scaleX: 1.18, scaleY: rs.sy, scaleZ: 1.05, seed: rs.seed });
            const chiseled = bakeConvexEdgeHighlight(makeFaceted(rawRock));
            const rMesh = markNamedPart(makeMesh(`volcanic_boulder_${idx + 1}`, chiseled, matRock));
            rMesh.position.set(rs.x, rs.r * rs.sy * 0.72, rs.z);
            rMesh.rotation.y = idx * 1.4;
            baseGroup.add(rMesh);
        });

        for (let m = 0; m < 4; m++) {
            const ang = (m / 4) * Math.PI * 2 + 0.55;
            const moss = makeMesh(`moss_cushion_${m + 1}`, makeSmoothBlob(0.082 * S, {
                wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.32, scaleY: 0.48, scaleZ: 1.08, seed: 50 + m
            }), matMoss);
            moss.position.set(Math.cos(ang) * 0.145 * S, L.moundH * 0.76, Math.sin(ang) * 0.145 * S);
            moss.rotation.y = ang;
            baseGroup.add(moss);
        }
    }

    const rosetteCrown = markNamedPart(makeMesh('strelitzia_rosette_crown', makeSmoothBlob(L.rRosette, {
        wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.92, seed: 77
    }), matSpathe));
    rosetteCrown.position.set(0, L.rosetteY + 0.012 * S, 0);
    animGroup.add(rosetteCrown);

    const bladeCrossSection = [
        [-1.0, 0.14],
        [-0.52, -0.02],
        [0.0, -0.18],
        [0.52, -0.02],
        [1.0, 0.14],
        [0.52, 0.24],
        [0.0, 0.12],
        [-0.52, 0.24]
    ];

    const foliageGroup = makeGroup('bop_foliage_group');
    animGroup.add(foliageGroup);
    const dewAnchors = [];

    for (let i = 0; i < L.leafCount; i++) {
        const u = L.leafCount > 1 ? i / (L.leafCount - 1) : 0.5;
        const isInner = i % 2 === 1;
        const yaw = (i / L.leafCount) * Math.PI * 2 + (isInner ? 0.22 : -0.14) + (rand() - 0.5) * 0.18;
        const stemH = (isInner ? L.leafSpanMax : L.leafSpanMin) * (0.88 + 0.22 * Math.sin(u * Math.PI));
        const leanZ = (isInner ? 0.18 : 0.29) * S * (0.9 + rand() * 0.2);
        const bladeLen = (isInner ? L.bladeLenMax : L.bladeLenMin) * (0.92 + rand() * 0.14);
        const bladeW = L.bladeHalfW * (isInner ? 1.06 : 0.94);

        const leafNode = makeGroup(`leaf_unit_${i + 1}`);
        leafNode.position.set(0, L.rosetteY, 0);
        leafNode.rotation.set(0, yaw, (rand() - 0.5) * 0.08);
        foliageGroup.add(leafNode);

        const stemPts = [
            [0, -0.025 * S, 0.015 * S],
            [0, stemH * 0.36, leanZ * 0.28],
            [0, stemH * 0.72, leanZ * 0.68],
            [0, stemH, leanZ]
        ];
        const stemMesh = makeMesh(`leaf_petiole_${i + 1}`, makeTaperedTube(
            stemPts, [0.021 * S, 0.017 * S, 0.014 * S, 0.011 * S], 9, 7, { capEnds: true }
        ), matMidrib);
        leafNode.add(stemMesh);

        const bZ0 = leanZ - 0.012 * S;
        const bY0 = stemH - 0.012 * S;
        const bladeSpine = [
            [0, bY0, bZ0],
            [0, bY0 + bladeLen * 0.32, bZ0 + bladeLen * 0.24],
            [0, bY0 + bladeLen * 0.58, bZ0 + bladeLen * 0.54],
            [0, bY0 + bladeLen * 0.70, bZ0 + bladeLen * 0.84],
            [0, bY0 + bladeLen * 0.64, bZ0 + bladeLen * 1.08]
        ];
        const bladeStations = [
            { t: 0.0, profile: bladeCrossSection, scaleX: bladeW * 0.14, scaleY: 0.014 * S },
            { t: 0.22, profile: bladeCrossSection, scaleX: bladeW * 0.86, scaleY: 0.018 * S },
            { t: 0.48, profile: bladeCrossSection, scaleX: bladeW * 1.04, scaleY: 0.017 * S },
            { t: 0.76, profile: bladeCrossSection, scaleX: bladeW * 0.72, scaleY: 0.013 * S },
            { t: 1.0, profile: bladeCrossSection, scaleX: bladeW * 0.06, scaleY: 0.006 * S }
        ];
        const bladeGeo = makeLoftSurface(bladeSpine, bladeStations, {
            tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const bladeMesh = markNamedPart(makeMesh(`leaf_blade_${i + 1}`, bladeGeo, i % 2 === 0 ? matLeaf : matLeafAlt));
        leafNode.add(bladeMesh);

        const ribMesh = makeMesh(`leaf_midrib_${i + 1}`, makeTaperedTube(
            bladeSpine.slice(0, 4), [0.010 * S, 0.0085 * S, 0.0065 * S, 0.004 * S], 8, 5, { capEnds: true }
        ), matMidrib);
        leafNode.add(ribMesh);

        if (i < 3) {
            const pDew = bladeSpine[2];
            dewAnchors.push({ parent: leafNode, pos: [bladeW * 0.32, pDew[1] + 0.012 * S, pDew[2]] });
        }
    }

    const shootNode = makeGroup('leaf_unfurling_shoot');
    shootNode.position.set(-0.028 * S, L.rosetteY, 0.022 * S);
    shootNode.rotation.set(0.14, -0.45, 0.16);
    const shootPts = [[0, -0.02 * S, 0], [0, 0.16 * S, 0.015 * S], [0, 0.34 * S, 0.045 * S], [0, 0.46 * S, 0.062 * S]];
    const shootMesh = markNamedPart(makeMesh('unfurling_leaf_shoot', makeTaperedTube(
        shootPts, [0.018 * S, 0.020 * S, 0.015 * S, 0.004 * S], 8, 7, { capEnds: true }
    ), matMidrib));
    shootNode.add(shootMesh);
    foliageGroup.add(shootNode);

    const spatheProfile = [
        [-0.75, 0.35],
        [-1.0, -0.12],
        [-0.55, -0.78],
        [0.0, -1.0],
        [0.55, -0.78],
        [1.0, -0.12],
        [0.75, 0.35],
        [0.0, 0.16]
    ];
    const petalProfile = [
        [-1.0, 0.0],
        [-0.45, -0.42],
        [0.0, -0.56],
        [0.45, -0.42],
        [1.0, 0.0],
        [0.45, 0.38],
        [0.0, 0.58],
        [-0.45, 0.38]
    ];

    const bloomsGroup = makeGroup('bop_blooms_group');
    animGroup.add(bloomsGroup);
    let maxBloomY = L.rosetteY + L.bloomHMin;

    for (let b = 0; b < L.bloomCount; b++) {
        const yaw = (b / L.bloomCount) * Math.PI * 2 + 0.38 + (b % 2 === 0 ? 0.12 : -0.10);
        const hFrac = L.bloomCount > 1 ? b / (L.bloomCount - 1) : 0.5;
        const stalkH = L.bloomHMin + (L.bloomHMax - L.bloomHMin) * (0.25 + 0.75 * Math.sin((hFrac * 0.75 + 0.15) * Math.PI));
        const reachZ = (0.11 + (b % 3) * 0.036) * S;
        if (L.rosetteY + stalkH > maxBloomY) maxBloomY = L.rosetteY + stalkH;

        const bloomNode = makeGroup(`bloom_unit_${b + 1}`);
        bloomNode.position.set(0, L.rosetteY, 0);
        bloomNode.rotation.y = yaw;
        bloomsGroup.add(bloomNode);

        const stalkPts = [
            [0, -0.025 * S, 0.01 * S],
            [0, stalkH * 0.42, reachZ * 0.35],
            [0, stalkH * 0.80, reachZ * 0.76],
            [0, stalkH, reachZ]
        ];
        const stalkMesh = makeMesh(`bloom_scape_${b + 1}`, makeTaperedTube(
            stalkPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.015 * S], 9, 7, { capEnds: true }
        ), matSpathe);
        bloomNode.add(stalkMesh);

        const headNode = makeGroup(`bloom_head_${b + 1}`);
        headNode.position.set(0, stalkH - 0.008 * S, reachZ);
        headNode.rotation.set(-0.18 + (b % 2) * 0.10, 0, (rand() - 0.5) * 0.10);
        bloomNode.add(headNode);

        const spL = L.spatheLen;
        const spatheSpine = [
            [0, -0.010 * S, -spL * 0.24],
            [0, 0.004 * S, spL * 0.08],
            [0, 0.018 * S, spL * 0.46],
            [0, 0.024 * S, spL * 0.82]
        ];
        const spatheStations = [
            { t: 0.0, profile: spatheProfile, scaleX: 0.016 * S, scaleY: 0.018 * S },
            { t: 0.28, profile: spatheProfile, scaleX: 0.028 * S, scaleY: 0.030 * S },
            { t: 0.65, profile: spatheProfile, scaleX: 0.020 * S, scaleY: 0.022 * S },
            { t: 1.0, profile: spatheProfile, scaleX: 0.004 * S, scaleY: 0.005 * S }
        ];
        const spatheMesh = markNamedPart(makeMesh(`bloom_spathe_${b + 1}`, makeLoftSurface(spatheSpine, spatheStations, {
            tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }), matSpathe));
        headNode.add(spatheMesh);

        const sepL = L.sepalLen;
        const sepalConfigs = [
            { zOff: -0.018 * S, tiltBack: -0.52, splayX: -0.22, lenScale: 0.92 },
            { zOff: 0.016 * S, tiltBack: -0.18, splayX: 0.0, lenScale: 1.08 },
            { zOff: 0.048 * S, tiltBack: 0.14, splayX: 0.22, lenScale: 0.96 }
        ];
        sepalConfigs.forEach((sc, si) => {
            const sl = sepL * sc.lenScale;
            const sepSpine = [
                [0, -0.005 * S, 0],
                [0, sl * 0.38, sl * 0.08],
                [0, sl * 0.74, sl * 0.02],
                [0, sl, -sl * 0.10]
            ];
            const sepStations = [
                { t: 0.0, profile: petalProfile, scaleX: 0.014 * S, scaleY: 0.010 * S },
                { t: 0.35, profile: petalProfile, scaleX: 0.026 * S, scaleY: 0.014 * S },
                { t: 0.72, profile: petalProfile, scaleX: 0.016 * S, scaleY: 0.009 * S },
                { t: 1.0, profile: petalProfile, scaleX: 0.003 * S, scaleY: 0.003 * S }
            ];
            const sepMesh = markNamedPart(makeMesh(`bloom_sepal_${b + 1}_${si + 1}`, makeLoftSurface(sepSpine, sepStations, {
                tubularSeg: 7, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
            }), matSepal));
            sepMesh.position.set(0, 0.006 * S, sc.zOff);
            sepMesh.rotation.set(sc.tiltBack, 0, sc.splayX);
            headNode.add(sepMesh);
        });

        const tL = L.tongueLen;
        const tongueSpine = [
            [0, 0.008 * S, 0.022 * S],
            [0, 0.036 * S, 0.022 * S + tL * 0.38],
            [0, 0.056 * S, 0.022 * S + tL * 0.76],
            [0, 0.062 * S, 0.022 * S + tL]
        ];
        const tongueStations = [
            { t: 0.0, profile: petalProfile, scaleX: 0.012 * S, scaleY: 0.010 * S },
            { t: 0.42, profile: petalProfile, scaleX: 0.022 * S, scaleY: 0.014 * S },
            { t: 0.78, profile: petalProfile, scaleX: 0.014 * S, scaleY: 0.009 * S },
            { t: 1.0, profile: petalProfile, scaleX: 0.003 * S, scaleY: 0.003 * S }
        ];
        const tongueMesh = markNamedPart(makeMesh(`bloom_tongue_${b + 1}`, makeLoftSurface(tongueSpine, tongueStations, {
            tubularSeg: 7, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }), matTongue));
        headNode.add(tongueMesh);

        const nectarMesh = makeMesh(`bloom_nectar_core_${b + 1}`, makeSmoothBlob(0.016 * S, {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.25, scaleZ: 1.35, seed: 90 + b
        }), matNectar, false);
        nectarMesh.position.set(0, 0.034 * S, 0.044 * S);
        headNode.add(nectarMesh);
    }

    dewAnchors.forEach((da, idx) => {
        const dew = makeMesh(`leaf_dew_bead_${idx + 1}`, makeSmoothBlob(0.011 * S, {
            wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.75, scaleZ: 1.0, seed: 110 + idx
        }), matNectar, false);
        dew.position.set(da.pos[0], da.pos[1], da.pos[2]);
        da.parent.add(dew);
    });

    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, maxBloomY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_bop_base', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider([foliageGroup, bloomsGroup], { name: 'col_bop_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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