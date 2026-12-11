// Asset: lavender | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure | Rig: static_diorama | Vinyl Chibi Botanical Diorama
export const meta = {
    id: 'lavender',
    name: 'Lavender Bush',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cluster', 'botanical_scatter', 'night_dew_glow'],
    sceneTags: ['lavender', 'flower', 'herb', 'botanical', 'nature', 'plant', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'provence_violet', options: ['provence_violet', 'royal_indigo', 'blush_heather'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bloomHeight: { type: 'number', group: 'proportion', default: 0.75, min: 0.55, max: 0.95, step: 0.1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        stemCount: { type: 'number', group: 'structure', default: 11, min: 7, max: 15, step: 2 },
        hasGardenMarker: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Provence Lavender', values: { colorway: 'provence_violet', accentColor: '', bloomHeight: 0.75, foliageSpread: 1.0, stemCount: 11, hasGardenMarker: true, nightMode: false } },
        compact_min: { label: 'Young Wild Clump', values: { colorway: 'provence_violet', accentColor: '', bloomHeight: 0.55, foliageSpread: 0.8, stemCount: 7, hasGardenMarker: false, nightMode: false } },
        grand_max: { label: 'Royal Estate Bush', values: { colorway: 'royal_indigo', accentColor: '', bloomHeight: 0.95, foliageSpread: 1.25, stemCount: 15, hasGardenMarker: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Dew Lavender', values: { colorway: 'royal_indigo', accentColor: '#C57BFF', bloomHeight: 0.85, foliageSpread: 1.0, stemCount: 13, hasGardenMarker: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Blush Heather', values: { colorway: 'blush_heather', accentColor: '#FF9E2C', bloomHeight: 0.65, foliageSpread: 1.15, stemCount: 9, hasGardenMarker: false, nightMode: false } }
    },
    relatedAssets: ['rosemary_bush', 'terracotta_herb_planter', 'wooden_garden_bench', 'stone_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['provence_violet', 'royal_indigo', 'blush_heather'], 'provence_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bloomHeight = clamp(options.bloomHeight, 0.55, 0.95, 0.75);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const stemCount = clampInt(options.stemCount, 7, 15, 11);
    const hasGardenMarker = options.hasGardenMarker !== undefined ? Boolean(options.hasGardenMarker) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bloomHeight, foliageSpread, stemCount, hasGardenMarker, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        provence_violet: {
            bloom: '#8B63C9', bloomTip: '#B896EB', foliage: '#6D8F76', stem: '#587A62',
            soil: '#5E4432', stone: '#8B9096', wood: '#9C6B3F', glow: '#D5A6FF'
        },
        royal_indigo: {
            bloom: '#5E43B5', bloomTip: '#8F78E6', foliage: '#5D8070', stem: '#4B6B5C',
            soil: '#543D2E', stone: '#7C838C', wood: '#7E5431', glow: '#C57BFF'
        },
        blush_heather: {
            bloom: '#B566A8', bloomTip: '#E39BD6', foliage: '#79997E', stem: '#618067',
            soil: '#664B38', stone: '#96928C', wood: '#A87649', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.provence_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        bloomHeight,
        foliageSpread,
        stemCount,
        rMound: 0.34 * foliageSpread,
        moundH: 0.14,
        rBush: 0.25 * foliageSpread,
        bushH: 0.24,
        rStem: 0.011,
        spikeH: 0.19 * (0.78 + bloomHeight * 0.3),
        rSpike: 0.032,
        rDew: 0.014,
        markerX: -0.22 * foliageSpread,
        markerZ: 0.20 * foliageSpread
    });

    const matSoil = makeMat('mat_lav_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.02, aoBottom: 0.52, weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_lav_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_lav_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matFoliage = makeMat('mat_lav_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.72, metalness: 0.02, aoBottom: 0.56
    });
    const matStem = makeMat('mat_lav_stem', 'secondary_trim', {
        color: pal.stem, roughness: 0.68, metalness: 0.02
    });
    const matBloom = makeMat('mat_lav_bloom', 'primary_surface', {
        color: pal.bloom, roughness: 0.50, metalness: 0.03, aoBottom: 0.64
    });
    const matBloomTip = makeMat('mat_lav_bloom_tip', 'cloth_accent', {
        color: pal.bloomTip, roughness: 0.44, metalness: 0.04
    });
    const matBrass = makeMat('mat_lav_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_lav_dew', 'glass_clear', {
        color: '#D6F3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_lav_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.provence_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lav_bloom) matByName.mat_lav_bloom.color.set(p.bloom);
        if (matByName.mat_lav_bloom_tip) matByName.mat_lav_bloom_tip.color.set(p.bloomTip);
        if (matByName.mat_lav_foliage) matByName.mat_lav_foliage.color.set(p.foliage);
        if (matByName.mat_lav_stem) matByName.mat_lav_stem.color.set(p.stem);
        if (matByName.mat_lav_soil) matByName.mat_lav_soil.color.set(p.soil);
        if (matByName.mat_lav_wood) matByName.mat_lav_wood.color.set(p.wood);
        if (matByName.mat_lav_glow) {
            matByName.mat_lav_glow.color.set(g);
            setDayEmissive(matByName.mat_lav_glow, g, 0.14);
            setNightEmissive(matByName.mat_lav_glow, g, 1.45);
        }
    });

    // 1. Grounded Miniature Soil Mound
    const soilGeo = makeSmoothBlob(L.rMound, {
        wSeg: lodSeg(14, 8), hSeg: lodSeg(10, 6), amp: 0.08, freq: 2.2,
        scaleX: 1.04, scaleY: L.moundH / (L.rMound * 2), scaleZ: 0.98, seed: 17
    });
    const soilMound = markNamedPart(makeMesh('lavender_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, L.moundH * 0.48, 0);
    animGroup.add(soilMound);

    // 2. Layered Vinyl Chibi Silver-Sage Foliage Cushions
    const cushionDefs = [
        { name: 'lavender_foliage_core', r: L.rBush * 0.78, pos: [0, L.moundH + L.bushH * 0.34, 0], sx: 1.05, sy: 0.76, sz: 1.02, seed: 31 },
        { name: 'lavender_foliage_front', r: L.rBush * 0.56, pos: [0.06 * L.foliageSpread, L.moundH + L.bushH * 0.24, 0.11 * L.foliageSpread], sx: 1.15, sy: 0.68, sz: 0.95, seed: 47 },
        { name: 'lavender_foliage_back', r: L.rBush * 0.58, pos: [-0.07 * L.foliageSpread, L.moundH + L.bushH * 0.28, -0.10 * L.foliageSpread], sx: 1.10, sy: 0.72, sz: 1.0, seed: 63 },
        { name: 'lavender_foliage_side', r: L.rBush * 0.48, pos: [0.13 * L.foliageSpread, L.moundH + L.bushH * 0.20, -0.04 * L.foliageSpread], sx: 1.0, sy: 0.65, sz: 1.12, seed: 79 }
    ];
    for (const c of cushionDefs) {
        const cGeo = makeSmoothBlob(c.r, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.12, freq: 2.6,
            scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed
        });
        const cMesh = markNamedPart(makeMesh(c.name, cGeo, matFoliage));
        cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
        animGroup.add(cMesh);
    }

    // 3. Radiating Lanceolate Sage Leaves Breaking the Base Silhouette
    const leafCount = 10;
    for (let i = 0; i < leafCount; i++) {
        const ang = (i / leafCount) * Math.PI * 2 + (rand() - 0.5) * 0.28;
        const leafLen = (0.18 + rand() * 0.07) * L.foliageSpread;
        const leafLift = 0.11 + rand() * 0.06;
        const cosA = Math.cos(ang), sinA = Math.sin(ang);
        const pts = [
            [cosA * 0.04 * L.foliageSpread, L.moundH * 0.62, sinA * 0.04 * L.foliageSpread],
            [cosA * (0.06 + leafLen * 0.52), L.moundH + leafLift * 0.72, sinA * (0.06 + leafLen * 0.52)],
            [cosA * (0.06 + leafLen), L.moundH + leafLift * 0.48, sinA * (0.06 + leafLen)]
        ];
        const leafGeo = makeTaperedTube(pts, [0.012, 0.022, 0.005], lodSeg(6, 4), lodSeg(5, 4), {
            profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0], capEnds: true
        });
        const leafMesh = makeMesh(`lavender_leaf_${i}`, leafGeo, matFoliage);
        animGroup.add(leafMesh);
    }

    // 4. Sculpted Watertight Beaded Lavender Flower Spike Profile (Shared Lathe)
    const sH = L.spikeH;
    const rSp = L.rSpike;
    const spikePairs = [
        [0, 0],
        [rSp * 0.34, sH * 0.04],
        [rSp * 0.96, sH * 0.14],
        [rSp * 0.62, sH * 0.25],
        [rSp * 1.02, sH * 0.37],
        [rSp * 0.58, sH * 0.49],
        [rSp * 0.90, sH * 0.61],
        [rSp * 0.50, sH * 0.73],
        [rSp * 0.72, sH * 0.84],
        [rSp * 0.38, sH * 0.94],
        [0, sH]
    ];
    const spikeGeo = makeLatheProfile(spikePairs, lodSeg(10, 6), null, 45);
    const tipBudGeo = makeSmoothBlob(rSp * 0.58, {
        wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.09, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: 109
    });
    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.15, seed: 131 });

    // 5. Golden-Angle Bouquet of Lavender Stalks & Flower Spikes
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const goldenAng = 2.3999632;

    for (let i = 0; i < L.stemCount; i++) {
        const ringT = Math.sqrt((i + 0.4) / L.stemCount);
        const ang = i * goldenAng + (rand() - 0.5) * 0.18;
        const cosA = Math.cos(ang), sinA = Math.sin(ang);

        const baseR = (0.02 + ringT * 0.13) * L.foliageSpread;
        const splayR = (0.05 + ringT * 0.25) * L.foliageSpread;
        const stalkH = L.bloomHeight * (1.02 - ringT * 0.26 + (rand() - 0.5) * 0.08);
        const stemTopY = Math.max(L.moundH + L.bushH * 0.75, stalkH - sH * 0.82);

        const p0 = [cosA * baseR, L.moundH * 0.52, sinA * baseR];
        const p1 = [cosA * (baseR + (splayR - baseR) * 0.42), L.moundH + (stemTopY - L.moundH) * 0.54, sinA * (baseR + (splayR - baseR) * 0.42)];
        const p2 = [cosA * splayR, stemTopY, sinA * splayR];

        const stemGeo = makeTaperedTube([p0, p1, p2], [L.rStem * 1.15, L.rStem * 0.92, L.rStem * 0.72], lodSeg(8, 5), lodSeg(5, 4), { capEnds: true });
        const stemMesh = makeMesh(`lavender_stem_${i}`, stemGeo, matStem);
        animGroup.add(stemMesh);

        dirVec.set(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]).normalize();
        const spikeScale = 0.86 + (1 - ringT) * 0.24 + (rand() - 0.5) * 0.08;
        const spikeMesh = makeMesh(`lavender_spike_${i}`, spikeGeo, matBloom);
        spikeMesh.position.set(p2[0] - dirVec.x * 0.02, p2[1] - dirVec.y * 0.02, p2[2] - dirVec.z * 0.02);
        spikeMesh.quaternion.setFromUnitVectors(upVec, dirVec);
        spikeMesh.scale.setScalar(spikeScale);
        if (i < 3) markNamedPart(spikeMesh);
        animGroup.add(spikeMesh);

        const tipOffset = (sH * 0.94 * spikeScale) - 0.02;
        const tipBud = makeMesh(`lavender_tip_bud_${i}`, tipBudGeo, matBloomTip);
        tipBud.position.set(p2[0] + dirVec.x * tipOffset, p2[1] + dirVec.y * tipOffset, p2[2] + dirVec.z * tipOffset);
        tipBud.quaternion.setFromUnitVectors(upVec, dirVec);
        tipBud.scale.setScalar(spikeScale);
        animGroup.add(tipBud);

        if (i % 3 === 1 && i < 10) {
            const dewDist = sH * 0.46 * spikeScale;
            const dewMat = (i === 1 || i === 7) ? matGlow : matDew;
            const dew = makeMesh(`lavender_dew_${i}`, dewGeo, dewMat, false);
            dew.position.set(
                p2[0] + dirVec.x * dewDist + cosA * rSp * 0.78 * spikeScale,
                p2[1] + dirVec.y * dewDist,
                p2[2] + dirVec.z * dewDist + sinA * rSp * 0.78 * spikeScale
            );
            animGroup.add(dew);
        }
    }
    spikeGeo.dispose();
    tipBudGeo.dispose();
    dewGeo.dispose();

    // 6. Asymmetric Botanical Garden Marker & Mossy Pebbles (Structure Knob)
    if (hasGardenMarker) {
        const stakeH = 0.24;
        const stakePost = markNamedPart(makeMesh('garden_marker_post', bakeConvexEdgeHighlight(makeRoundedBox(0.032, stakeH, 0.026, 0.006, 2, 2.5)), matWood));
        stakePost.position.set(L.markerX, L.moundH * 0.56 + stakeH * 0.5, L.markerZ);
        stakePost.rotation.set(0.06, -0.42, 0.05);
        animGroup.add(stakePost);

        const plaqueW = 0.16, plaqueH = 0.095, plaqueD = 0.022;
        const plaqueMesh = markNamedPart(makeMesh('garden_marker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.006, 2, 2.5)), matWood));
        plaqueMesh.position.set(L.markerX + 0.005, L.moundH * 0.56 + stakeH - 0.025, L.markerZ + 0.012);
        plaqueMesh.rotation.set(-0.22, -0.42, 0.04);
        animGroup.add(plaqueMesh);

        const brassPin = makeMesh('garden_marker_pin', makeRoundedBox(0.014, 0.014, 0.028, 0.004, 1, 2.6), matBrass);
        brassPin.position.set(L.markerX + 0.005, L.moundH * 0.56 + stakeH - 0.025, L.markerZ + 0.012);
        brassPin.rotation.copy(plaqueMesh.rotation);
        animGroup.add(brassPin);

        const labelMat = makeCanvasDecal('mat_lav_marker_label', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F5EBDC';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#587A62';
            ctx2d.fillRect(w * 0.16, h * 0.52, w * 0.03, h * 0.28);
            ctx2d.fillStyle = pal.bloom;
            for (let k = 0; k < 4; k++) {
                ctx2d.beginPath();
                ctx2d.ellipse(w * 0.175, h * (0.26 + k * 0.08), w * 0.04, h * 0.042, 0, 0, Math.PI * 2);
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#3E2718';
            ctx2d.font = 'bold 58px Georgia, serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LAVANDULA', w * 0.27, h * 0.44, w * 0.64);
            ctx2d.fillStyle = '#6D5A4B';
            ctx2d.font = 'italic 34px Georgia, serif';
            ctx2d.fillText('Herb Garden', w * 0.27, h * 0.68, w * 0.64);
        }, { width: 512, height: 256, roughness: 0.48, metalness: 0.02, transparent: false });

        mountSurfaceDecal('garden_marker_label', plaqueMesh, labelMat, [plaqueW * 0.84, plaqueH * 0.78], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const stoneBigGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * L.foliageSpread, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95, seed: 211
        })));
        const stoneBig = markNamedPart(makeMesh('garden_stone_main', stoneBigGeo, matStone));
        stoneBig.position.set(0.20 * L.foliageSpread, L.moundH * 0.52, -0.15 * L.foliageSpread);
        stoneBig.rotation.set(0.04, 0.65, -0.05);
        animGroup.add(stoneBig);

        const stoneSmallGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.052 * L.foliageSpread, {
            wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.05, seed: 227
        })));
        const stoneSmall = makeMesh('garden_stone_pebble', stoneSmallGeo, matStone);
        stoneSmall.position.set(0.11 * L.foliageSpread, L.moundH * 0.56, -0.22 * L.foliageSpread);
        stoneSmall.rotation.set(-0.05, -0.4, 0.04);
        animGroup.add(stoneSmall);
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, L.moundH * 0.5, L.rMound], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.bloomHeight + 0.05, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_lavender_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}