// Asset: sweet_corn_cob | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Sub-Category: culinary_food

export const meta = {
    id: 'sweet_corn_cob',
    name: 'Sweet Corn Cob',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['corn', 'food', 'vegetable', 'harvest', 'farm', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'sweet_gold', options: ['sweet_gold', 'roasted_elote', 'calico_heirloom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cobHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasButterGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Buttered Corn', values: { variety: 'sweet_gold', accentColor: '', cobHeight: 1.0, hasButterGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Harvest Ear', values: { variety: 'sweet_gold', accentColor: '', cobHeight: 0.80, hasButterGarnish: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Calico Harvest', values: { variety: 'calico_heirloom', accentColor: '', cobHeight: 1.25, hasButterGarnish: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Night Market Elote', values: { variety: 'roasted_elote', accentColor: '#FF9E2C', cobHeight: 1.05, hasButterGarnish: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Charred Cob', values: { variety: 'roasted_elote', accentColor: '#E85D2A', cobHeight: 0.95, hasButterGarnish: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['harvest_pumpkin_pie', 'rustic_farm_basket', 'grilled_elote_skewer', 'golden_wheat_sheaf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeRoundedBox,
        makeSubdividedSheet, makeTaperedTube, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['sweet_gold', 'roasted_elote', 'calico_heirloom'], 'sweet_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cobHeight = clamp(options.cobHeight, 0.80, 1.25, 1.0);
    const hasButterGarnish = options.hasButterGarnish !== undefined ? Boolean(options.hasButterGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, cobHeight, hasButterGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        sweet_gold: {
            kernelA: '#F7C631', kernelB: '#FFE066', kernelC: '#F2B01E',
            cobCore: '#D98A1A', huskOuter: '#4E9A3F', huskInner: '#9ED15B',
            stalk: '#7A5630', silk: '#D8A85A', butter: '#FFF1A8', herb: '#3B8C5A',
            charm: '#FF9E2C', twine: '#B58954', tagBg: '#F6E6C2'
        },
        roasted_elote: {
            kernelA: '#E89B22', kernelB: '#F5C443', kernelC: '#8A481E',
            cobCore: '#7A3E18', huskOuter: '#5D7A36', huskInner: '#B4B963',
            stalk: '#5E3D22', silk: '#8C5E35', butter: '#FFF4D2', herb: '#C93B4B',
            charm: '#FF7B29', twine: '#9C6B3F', tagBg: '#EFE0BE'
        },
        calico_heirloom: {
            kernelA: '#E3A42B', kernelB: '#9E3242', kernelC: '#4B3A63',
            cobCore: '#A66A2C', huskOuter: '#6D8E42', huskInner: '#C9C474',
            stalk: '#6E4726', silk: '#C8924C', butter: '#FFF0B8', herb: '#3B8C5A',
            charm: '#FFB833', twine: '#A87C4A', tagBg: '#F3E3BF'
        }
    };
    const pal = PALETTES[variety] || PALETTES.sweet_gold;
    const charmHex = resolveHex(accentColor, pal.charm);

    const tierCount = Math.round(clamp(7 + (cobHeight - 0.80) * 6.5, 6, 10, 8));
    const colCount = cobHeight >= 1.15 ? 9 : 8;

    const L = strictLayout({
        S,
        cobHeight,
        tierCount,
        colCount,
        stalkH: 0.068 * S,
        rStalk: 0.036 * S,
        cobBotY: 0.058 * S,
        cobH: 0.345 * S * cobHeight,
        rCob: 0.062 * S,
        rHuskBase: 0.066 * S,
        rKernel: 0.022 * S,
        tagW: 0.056 * S,
        tagH: 0.068 * S,
        tagD: 0.009 * S
    });

    const matStalk = makeMat('mat_corn_stalk', 'wood_natural', { color: pal.stalk, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matCobCore = makeMat('mat_corn_cob_core', 'organic_skin', { color: pal.cobCore, roughness: 0.56, metalness: 0.02, aoMode: 'warm' });
    const matKernelA = makeMat('mat_corn_kernel_a', 'organic_skin', { color: pal.kernelA, roughness: 0.34, metalness: 0.04, aoMode: 'warm' });
    const matKernelB = makeMat('mat_corn_kernel_b', 'organic_skin', { color: pal.kernelB, roughness: 0.38, metalness: 0.04, aoMode: 'warm' });
    const matKernelC = makeMat('mat_corn_kernel_c', 'organic_skin', { color: pal.kernelC, roughness: 0.42, metalness: 0.03, aoMode: 'warm' });
    const matHuskOuter = makeMat('mat_corn_husk_outer', 'primary_surface', { color: pal.huskOuter, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm', side: THREE.DoubleSide });
    const matHuskInner = makeMat('mat_corn_husk_inner', 'secondary_trim', { color: pal.huskInner, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm', side: THREE.DoubleSide });
    const matSilk = makeMat('mat_corn_silk', 'cloth_accent', { color: pal.silk, roughness: 0.76, metalness: 0.02 });
    const matButter = makeMat('mat_corn_butter', 'secondary_trim', { color: pal.butter, roughness: 0.14, metalness: 0.05, aoMode: 'warm' });
    const matHerb = makeMat('mat_corn_herb', 'cloth_accent', { color: pal.herb, roughness: 0.66, metalness: 0.02 });
    const matTwine = makeMat('mat_corn_twine', 'cloth_accent', { color: pal.twine, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_corn_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88 });
    const matTagWood = makeMat('mat_corn_tag_wood', 'wood_natural', { color: pal.tagBg, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matCharm = makeMat('mat_corn_harvest_charm', 'emissive_core', {
        color: charmHex, roughness: 0.16, metalness: 0.10,
        emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: charmHex, dayEmissiveIntensity: 0.18,
        nightEmissive: charmHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_corn_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFE066';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.34, 14, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.68, w - 48);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#B85D19';
        ctx.fillText('GRADE A', w * 0.5, h * 0.84, w - 48);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.sweet_gold;
        const g = rHex(applied.accentColor, p.charm);
        if (matByName.mat_corn_kernel_a) matByName.mat_corn_kernel_a.color.set(p.kernelA);
        if (matByName.mat_corn_kernel_b) matByName.mat_corn_kernel_b.color.set(p.kernelB);
        if (matByName.mat_corn_kernel_c) matByName.mat_corn_kernel_c.color.set(p.kernelC);
        if (matByName.mat_corn_cob_core) matByName.mat_corn_cob_core.color.set(p.cobCore);
        if (matByName.mat_corn_husk_outer) matByName.mat_corn_husk_outer.color.set(p.huskOuter);
        if (matByName.mat_corn_husk_inner) matByName.mat_corn_husk_inner.color.set(p.huskInner);
        if (matByName.mat_corn_stalk) matByName.mat_corn_stalk.color.set(p.stalk);
        if (matByName.mat_corn_silk) matByName.mat_corn_silk.color.set(p.silk);
        if (matByName.mat_corn_butter) matByName.mat_corn_butter.color.set(p.butter);
        if (matByName.mat_corn_herb) matByName.mat_corn_herb.color.set(p.herb);
        if (matByName.mat_corn_harvest_charm) {
            matByName.mat_corn_harvest_charm.color.set(g);
            setDayEmissive(matByName.mat_corn_harvest_charm, g, 0.18);
            setNightEmissive(matByName.mat_corn_harvest_charm, g, 1.35);
        }
    });

    const evalCobR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const profile = 0.74 + 0.28 * Math.sin(t * Math.PI * 0.88) - 0.34 * Math.pow(t, 2.6);
        return L.rCob * Math.max(0.36, profile);
    };

    const stalkGeo = makeLatheProfile([
        [0, 0],
        [L.rStalk * 1.18, 0],
        [L.rStalk * 1.24, L.stalkH * 0.26],
        [L.rStalk * 0.96, L.stalkH * 0.65],
        [L.rHuskBase * 0.92, L.stalkH * 1.15],
        [0, L.stalkH * 1.22]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('corn_stalk_base', stalkGeo, matStalk)));
    stalkGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStalk * 0.92, L.stalkH * 0.36],
        [L.rStalk * 1.20, L.stalkH * 0.40],
        [L.rStalk * 1.20, L.stalkH * 0.64],
        [L.rStalk * 0.92, L.stalkH * 0.68]
    ], 14));
    animGroup.add(makeMesh('corn_stalk_ferrule', collarGeo, matBrass));
    collarGeo.dispose();

    const cobPairs = [[0, L.cobBotY]];
    for (let k = 0; k <= 10; k++) {
        const u = k / 10;
        const r = evalCobR(u) * (k === 10 ? 0.55 : 0.96);
        cobPairs.push([r, L.cobBotY + u * L.cobH]);
    }
    cobPairs.push([0, L.cobBotY + L.cobH + 0.012 * S]);
    const cobGeo = makeLatheProfile(cobPairs, 16);
    animGroup.add(markNamedPart(makeMesh('corn_cob_core', cobGeo, matCobCore)));
    cobGeo.dispose();

    const kernelGeoA = makeSmoothBlob(L.rKernel, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.4, scaleX: 1.12, scaleY: 0.86, scaleZ: 0.84, seed: 17 });
    const kernelGeoB = makeSmoothBlob(L.rKernel, { wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.6, scaleX: 1.08, scaleY: 0.90, scaleZ: 0.82, seed: 31 });
    const kernelMats = [matKernelA, matKernelB, matKernelC];

    for (let row = 0; row < L.tierCount; row++) {
        const u = 0.09 + (row / Math.max(1, L.tierCount - 1)) * 0.83;
        const y = L.cobBotY + u * L.cobH;
        const rSurface = evalCobR(u);
        const rowCols = u > 0.84 ? Math.max(6, L.colCount - 2) : L.colCount;
        const azOffset = (row % 2) * (Math.PI / rowCols);
        const kScale = 0.72 + 0.34 * Math.sin(u * Math.PI * 0.90);

        for (let col = 0; col < rowCols; col++) {
            const ang = azOffset + (col / rowCols) * Math.PI * 2;
            const matPick = (row * 3 + col) % 7 === 0 ? kernelMats[2] : ((row + col) % 2 === 0 ? kernelMats[0] : kernelMats[1]);
            const kGeo = (row + col) % 2 === 0 ? kernelGeoA : kernelGeoB;
            const kMesh = makeMesh(`corn_kernel_r${row + 1}_c${col + 1}`, kGeo, matPick);
            const rPos = rSurface - 0.004 * S;
            kMesh.position.set(Math.sin(ang) * rPos, y + (rand() - 0.5) * 0.004 * S, Math.cos(ang) * rPos);
            kMesh.rotation.set((rand() - 0.5) * 0.09, ang, (rand() - 0.5) * 0.09);
            kMesh.scale.setScalar(kScale);
            animGroup.add(kMesh);
        }
    }

    const crownKernel = makeMesh('corn_kernel_crown', kernelGeoA, matKernelB);
    crownKernel.position.set(0, L.cobBotY + L.cobH + 0.004 * S, 0);
    crownKernel.scale.set(0.95, 0.75, 0.95);
    animGroup.add(crownKernel);
    kernelGeoA.dispose();
    kernelGeoB.dispose();

    const outerAngles = [36, 108, 180, 252, 324];
    for (let i = 0; i < outerAngles.length; i++) {
        const angRad = (outerAngles[i] * Math.PI) / 180;
        const isHeroDroop = i === 0 || i === 3;
        const leafH = L.cobH * (isHeroDroop ? 0.68 : 0.78);
        const leafW = L.rHuskBase * 1.48;
        const leafGeo = makeSubdividedSheet(leafW, leafH, 0.008 * S, {
            segX: 5, segY: 6, topWidthRatio: 0.18, bottomWidthRatio: 1.0,
            curveZ: (isHeroDroop ? 0.095 : 0.068) * S,
            slopeZ: (isHeroDroop ? 0.055 : 0.036) * S,
            wrapCurvX: 1.65, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
        });
        const leafMesh = makeMesh(`corn_husk_outer_${i + 1}`, leafGeo, matHuskOuter);
        const rBase = L.rHuskBase * 0.72;
        leafMesh.position.set(Math.sin(angRad) * rBase, L.cobBotY - 0.012 * S, Math.cos(angRad) * rBase);
        leafMesh.rotation.set(0.18 + (isHeroDroop ? 0.14 : 0.02) + (rand() - 0.5) * 0.05, angRad, (rand() - 0.5) * 0.06);
        animGroup.add(i === 0 ? markNamedPart(leafMesh) : leafMesh);
        leafGeo.dispose();
    }

    const innerAngles = [72, 144, 216, 288];
    for (let i = 0; i < innerAngles.length; i++) {
        const angRad = (innerAngles[i] * Math.PI) / 180;
        const leafH = L.cobH * (i === 2 ? 0.72 : 0.62);
        const leafW = L.rHuskBase * 1.18;
        const leafGeo = makeSubdividedSheet(leafW, leafH, 0.006 * S, {
            segX: 4, segY: 5, topWidthRatio: 0.16, bottomWidthRatio: 0.94,
            curveZ: 0.044 * S, slopeZ: 0.024 * S,
            wrapCurvX: 1.85, pleatAmp: 0.004 * S, pleatCount: 2, centered: false
        });
        const leafMesh = makeMesh(`corn_husk_inner_${i + 1}`, leafGeo, matHuskInner);
        const rBase = L.rHuskBase * 0.66;
        leafMesh.position.set(Math.sin(angRad) * rBase, L.cobBotY - 0.004 * S, Math.cos(angRad) * rBase);
        leafMesh.rotation.set(0.08 + (rand() - 0.5) * 0.04, angRad, (rand() - 0.5) * 0.05);
        animGroup.add(leafMesh);
        leafGeo.dispose();
    }

    const silkTopY = L.cobBotY + L.cobH;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.35;
        const c = Math.cos(ang), s = Math.sin(ang);
        const sweep = (0.045 + (i % 3) * 0.018) * S;
        const droop = (0.032 + (i % 2) * 0.022) * S;
        const pts = [
            [s * 0.008 * S, silkTopY - 0.010 * S, c * 0.008 * S],
            [s * sweep * 0.52, silkTopY + 0.032 * S, c * sweep * 0.52],
            [s * sweep, silkTopY + 0.016 * S - droop * 0.35, c * sweep],
            [s * (sweep + 0.020 * S), silkTopY - droop, c * (sweep + 0.020 * S)]
        ];
        const silkGeo = makeTaperedTube(pts, [0.0042 * S, 0.0032 * S, 0.0022 * S, 0.0012 * S], 8, 5);
        animGroup.add(makeMesh(`corn_silk_strand_${i + 1}`, silkGeo, matSilk));
        silkGeo.dispose();
    }

    if (hasButterGarnish) {
        const butterY = L.cobBotY + L.cobH * 0.72;
        const butterR = evalCobR(0.72);
        const butterGeo = makeRoundedBox(0.058 * S, 0.024 * S, 0.054 * S, 0.008 * S, 2, 2.4);
        const butterMesh = makeMesh('corn_butter_pat', butterGeo, matButter);
        butterMesh.position.set(0.012 * S, butterY, butterR + 0.006 * S);
        butterMesh.rotation.set(0.28, 0.22, -0.18);
        animGroup.add(markNamedPart(butterMesh));
        butterGeo.dispose();

        const dripGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 0.75, scaleY: 1.55, scaleZ: 0.70, seed: 42 });
        for (const [di, dx, dy, dz, ds] of [
            [1, 0.024, -0.022, 0.004, 1.0],
            [2, -0.006, -0.030, 0.008, 0.85],
            [3, 0.008, -0.044, 0.006, 0.70]
        ]) {
            const drip = makeMesh(`corn_butter_drip_${di}`, dripGeo, matButter);
            drip.position.set(dx * S, butterY + dy * S, butterR + dz * S);
            drip.scale.setScalar(ds);
            animGroup.add(drip);
        }
        dripGeo.dispose();

        const herbGeo = makeRoundedBox(0.011 * S, 0.004 * S, 0.007 * S, 0.0015 * S, 1, 2.2);
        for (const [hi, hx, hy, hz, hr] of [
            [1, 0.020, 0.012, 0.014, 0.4],
            [2, 0.002, 0.013, 0.002, -0.6],
            [3, 0.016, 0.010, -0.008, 1.1],
            [4, -0.004, -0.016, 0.012, 0.8],
            [5, 0.028, -0.008, 0.008, -0.9]
        ]) {
            const flake = makeMesh(`corn_herb_flake_${hi}`, herbGeo, matHerb);
            flake.position.set(hx * S, butterY + hy * S, butterR + hz * S);
            flake.rotation.set(0.25, hr, -0.15);
            animGroup.add(flake);
        }
        herbGeo.dispose();

        const twineGeo = wrapRibbonOnSurface(L.rHuskBase * 0.88, L.cobBotY - 0.004 * S, L.cobBotY + 0.024 * S, {
            turns: 2.5, samples: 28, thickness: 0.006 * S, width: 0.009 * S, embed: 0.002 * S, profile: 'round'
        });
        animGroup.add(makeMesh('corn_husk_twine_wrap', twineGeo, matTwine));
        twineGeo.dispose();

        const tagZ = L.rHuskBase + 0.028 * S;
        const tagY = L.cobBotY + 0.010 * S;
        const cordGeo = makeTaperedTube([
            [0, tagY + 0.006 * S, L.rHuskBase * 0.82],
            [0, tagY + 0.010 * S, tagZ - 0.004 * S]
        ], 0.0045 * S, 6, 5);
        animGroup.add(makeMesh('corn_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const charmGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
        const charmMesh = makeMesh('corn_harvest_charm_bead', charmGeo, matCharm);
        charmMesh.position.set(0, tagY + 0.012 * S, tagZ - 0.004 * S);
        animGroup.add(markNamedPart(charmMesh));
        charmGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 1, 2.4));
        const tagMesh = makeMesh('corn_harvest_tag', tagGeo, matTagWood);
        tagMesh.position.set(0, tagY - L.tagH * 0.34, tagZ + L.tagD * 0.5);
        tagMesh.rotation.set(-0.18, 0, 0.05);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('corn_harvest_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.84], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.cobBotY + L.cobH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_corn_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}