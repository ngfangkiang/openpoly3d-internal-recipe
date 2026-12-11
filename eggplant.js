// Asset: eggplant | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Style: vinyl_chibi
// Glossy curved aubergine with sculpted calyx sepals, woody stem, dew droplets, harvest tag & sliced tray.

export const meta = {
    id: 'eggplant',
    name: 'Fresh Garden Eggplant',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'farm_produce'],
    sceneTags: ['eggplant', 'aubergine', 'vegetable', 'food', 'produce', 'farm', 'harvest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'classic_purple', options: ['classic_purple', 'japanese_slender', 'white_heirloom', 'striped_graffiti'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.04 },
        hasHarvestTag: { type: 'boolean', group: 'structure', default: true },
        hasServingTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Garden Harvest Eggplant',
            values: { variety: 'classic_purple', accentColor: '', plumpness: 1.0, hasHarvestTag: true, hasServingTray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Fresh Baby Aubergine',
            values: { variety: 'japanese_slender', accentColor: '', plumpness: 0.78, hasHarvestTag: false, hasServingTray: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Prize Fair Eggplant',
            values: { variety: 'classic_purple', accentColor: '#D4A24C', plumpness: 1.22, hasHarvestTag: true, hasServingTray: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Dew Aubergine',
            values: { variety: 'striped_graffiti', accentColor: '#00E5FF', plumpness: 1.04, hasHarvestTag: true, hasServingTray: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Heirloom White Market Pick',
            values: { variety: 'white_heirloom', accentColor: '#56A846', plumpness: 0.92, hasHarvestTag: true, hasServingTray: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['heirloom_tomato_cluster', 'wooden_harvest_crate', 'artisan_chefs_knife', 'rustic_wicker_picnic_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['classic_purple', 'japanese_slender', 'white_heirloom', 'striped_graffiti'], 'classic_purple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.78, 1.22, 1.0);
    const hasHarvestTag = options.hasHarvestTag !== undefined ? Boolean(options.hasHarvestTag) : true;
    const hasServingTray = options.hasServingTray !== undefined ? Boolean(options.hasServingTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, plumpness, hasHarvestTag, hasServingTray, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_purple: { skin: '#4A1D5E', calyx: '#4F8A3B', stem: '#3D632C', flesh: '#F5EED8', charm: '#FF9E2C', tag: '#E6D2AE' },
        japanese_slender: { skin: '#36144C', calyx: '#3E7A32', stem: '#2F5225', flesh: '#F7F2E2', charm: '#FF6B6B', tag: '#DFC7A0' },
        white_heirloom: { skin: '#F2EDE2', calyx: '#5D9B45', stem: '#4B7233', flesh: '#FAF6E8', charm: '#56A846', tag: '#DEC8A2' },
        striped_graffiti: { skin: '#7A3E9D', calyx: '#4B8E42', stem: '#3B662F', flesh: '#F4ECDA', charm: '#00E5FF', tag: '#E8D8BC' }
    };
    const pal = PALETTES[variety] || PALETTES.classic_purple;
    const charmHex = resolveHex(accentColor, pal.charm);

    const rBellyCalc = 0.104 * S * plumpness;
    const rSliceCalc = 0.056 * S;
    const eggXCalc = hasServingTray ? -0.046 * S : 0;
    const eggZCalc = hasServingTray ? -0.018 * S : 0;
    const sliceDistCalc = rBellyCalc + rSliceCalc + 0.016 * S;
    const sliceAng = 0.48;
    const sliceXCalc = eggXCalc + Math.cos(sliceAng) * sliceDistCalc;
    const sliceZCalc = eggZCalc + Math.sin(sliceAng) * sliceDistCalc;
    const sliceEdgeDist = Math.hypot(sliceXCalc, sliceZCalc) + rSliceCalc;
    const bodyEdgeDist = Math.hypot(eggXCalc, eggZCalc) + rBellyCalc;

    const L = strictLayout({
        S,
        trayH: hasServingTray ? 0.026 * S : 0,
        rTray: Math.max(0.225 * S, Math.max(sliceEdgeDist, bodyEdgeDist) + 0.028 * S),
        bodyH: 0.345 * S,
        rBelly: rBellyCalc,
        rNeck: 0.043 * S * (0.86 + 0.14 * plumpness),
        rBase: 0.074 * S * plumpness,
        stemH: 0.088 * S,
        rStemBase: 0.021 * S,
        rStemTip: 0.013 * S,
        curveX: 0.022 * S,
        curveZ: 0.026 * S,
        eggX: eggXCalc,
        eggZ: eggZCalc,
        eggBaseY: hasServingTray ? 0.018 * S : 0,
        rSlice: rSliceCalc,
        sliceH: 0.020 * S,
        sliceX: sliceXCalc,
        sliceZ: sliceZCalc,
        hasHarvestTag,
        hasServingTray
    });

    const matSkin = makeMat('mat_eggplant_skin', 'organic_skin', {
        color: pal.skin,
        roughness: 0.18,
        metalness: 0.04,
        clearcoat: 0.52,
        clearcoatRoughness: 0.14,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset
    });
    const matCalyx = makeMat('mat_eggplant_calyx', 'primary_surface', {
        color: pal.calyx,
        roughness: 0.74,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matStem = makeMat('mat_eggplant_stem', 'wood_natural', {
        color: pal.stem,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'bark',
        aoMode: 'warm'
    });
    const matPith = makeMat('mat_eggplant_pith', 'organic_skin', {
        color: '#D9CFA8',
        roughness: 0.86,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matDew = makeMat('mat_eggplant_dew', 'glass_clear', {
        color: '#E6F9FF',
        roughness: 0.08,
        metalness: 0.08,
        transparent: true,
        opacity: 0.58,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matTwine = makeMat('mat_harvest_twine', 'cloth_accent', {
        color: '#B89668',
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'woven_basket',
        aoMode: 'warm'
    });
    const matTag = makeMat('mat_harvest_tag', 'secondary_trim', {
        color: pal.tag,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_tag_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matCharm = makeMat('mat_harvest_charm', 'emissive_core', {
        color: charmHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: charmHex,
        emissiveIntensity: nightMode ? 1.40 : 0.12,
        dayEmissive: charmHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: charmHex,
        nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });
    const matTray = makeMat('mat_harvest_tray', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matFlesh = makeMat('mat_eggplant_flesh', 'organic_skin', {
        color: pal.flesh,
        roughness: 0.78,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matHerb = makeMat('mat_herb_leaf', 'primary_surface', {
        color: '#56A846',
        roughness: 0.52,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });

    const tagDecalMat = makeCanvasDecal('mat_harvest_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#4F8A3B';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.34, w * 0.16, h * 0.09, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2E5922';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.37, h * 0.39);
        ctx.lineTo(w * 0.63, h * 0.29);
        ctx.stroke();
        ctx.fillStyle = '#4A2B18';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.59, w * 0.74);
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FARM PICK', w * 0.5, h * 0.76, w * 0.74);
    }, { width: 256, height: 256, roughness: 0.80, transparent: true });

    const sliceDecalMat = makeCanvasDecal('mat_slice_flesh_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.47;
        const grad = ctx.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        grad.addColorStop(0, '#F7F1DC');
        grad.addColorStop(0.68, '#ECE3C2');
        grad.addColorStop(0.92, '#D7DCAB');
        grad.addColorStop(1, '#58256E');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(138, 148, 98, 0.45)';
        ctx.lineWidth = 4;
        for (let k = 0; k < 5; k++) {
            const a = (k / 5) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * rMax * 0.74, cy + Math.sin(a) * rMax * 0.74);
            ctx.stroke();
        }
        ctx.fillStyle = '#C9B17A';
        for (let k = 0; k < 18; k++) {
            const a = (k / 18) * Math.PI * 2 + (k % 2) * 0.14;
            const rr = rMax * (0.46 + (k % 3) * 0.11);
            ctx.beginPath();
            ctx.ellipse(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 6, 3.5, a, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 256, height: 256, roughness: 0.76, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.classic_purple;
        const cHex = rHex(applied.accentColor, p.charm);
        if (matByName.mat_eggplant_skin) matByName.mat_eggplant_skin.color.set(p.skin);
        if (matByName.mat_eggplant_calyx) matByName.mat_eggplant_calyx.color.set(p.calyx);
        if (matByName.mat_eggplant_stem) matByName.mat_eggplant_stem.color.set(p.stem);
        if (matByName.mat_eggplant_flesh) matByName.mat_eggplant_flesh.color.set(p.flesh);
        if (matByName.mat_harvest_tag) matByName.mat_harvest_tag.color.set(p.tag);
        if (matByName.mat_harvest_charm) {
            matByName.mat_harvest_charm.color.set(cHex);
            setDayEmissive(matByName.mat_harvest_charm, cHex, 0.12);
            setNightEmissive(matByName.mat_harvest_charm, cHex, 1.40);
        }
    });

    const evalBodyCenter = (u) => {
        const t = Math.max(0, Math.min(1, u));
        return [
            L.eggX + L.curveX * Math.sin(t * Math.PI * 0.85) * t,
            L.eggBaseY + t * L.bodyH,
            L.eggZ + L.curveZ * Math.sin(t * Math.PI) * (0.35 + 0.65 * t)
        ];
    };

    const evalBodyRadius = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t <= 0.04) return L.rBase * (0.38 + (t / 0.04) * 0.34);
        if (t <= 0.34) {
            const k = (t - 0.04) / 0.30;
            return L.rBase * 0.72 + (L.rBelly - L.rBase * 0.72) * Math.sin(k * Math.PI * 0.5);
        }
        const k = (t - 0.34) / 0.66;
        const smooth = k * k * (3 - 2 * k);
        return L.rBelly * (1 - smooth) + L.rNeck * smooth;
    };

    const bodyPath = [];
    const bodyStations = [];
    const bodySteps = 10;
    for (let i = 0; i <= bodySteps; i++) {
        const u = i / bodySteps;
        bodyPath.push(evalBodyCenter(u));
        const r = evalBodyRadius(u);
        bodyStations.push({ t: u, profile: 'circle', scaleX: r, scaleY: r * 0.96 });
    }
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: lodSeg(22, 14),
        radialSeg: lodSeg(20, 14),
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    const bodyMesh = markNamedPart(makeMesh('eggplant_body', bodyGeo, matSkin));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const scarPos = evalBodyCenter(0.02);
    const scarGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.38, scaleZ: 1.1, seed: 17 });
    const scarMesh = makeMesh('eggplant_blossom_scar', scarGeo, matStem);
    scarMesh.position.set(scarPos[0], scarPos[1] + 0.002 * S, scarPos[2]);
    animGroup.add(scarMesh);
    scarGeo.dispose();

    const crownCenter = evalBodyCenter(0.95);
    const crownTop = evalBodyCenter(1.0);
    const rCrown = L.rNeck * 1.16;
    const crownGeo = makeLatheProfile([
        [0, -0.020 * S],
        [rCrown * 0.92, -0.018 * S],
        [rCrown * 1.12, 0.004 * S],
        [rCrown * 0.96, 0.026 * S],
        [L.rStemBase * 1.35, 0.044 * S],
        [0, 0.046 * S]
    ], lodSeg(16, 12));
    const crownMesh = markNamedPart(makeMesh('eggplant_calyx_crown', crownGeo, matCalyx));
    crownMesh.position.set(crownCenter[0], crownCenter[1], crownCenter[2]);
    crownMesh.rotation.set(0.08, 0, -0.06);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const sepalCount = 6;
    for (let i = 0; i < sepalCount; i++) {
        const ang = (i / sepalCount) * Math.PI * 2 + (rand() - 0.5) * 0.16;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const uEnd = 0.64 + (i % 2) * 0.06 + (rand() - 0.5) * 0.03;
        const sepalPts = [];
        const sepalRadii = [];
        const samples = 6;
        for (let k = 0; k <= samples; k++) {
            const f = k / samples;
            const u = 0.98 - f * (0.98 - uEnd);
            const c = evalBodyCenter(u);
            const rSurf = evalBodyRadius(u);
            const curlOut = f > 0.72 ? Math.pow((f - 0.72) / 0.28, 1.8) * 0.016 * S : 0;
            const rOff = (f === 0 ? -0.006 * S : 0.006 * S) + curlOut;
            sepalPts.push([c[0] + ca * (rSurf + rOff), c[1] + (f === 0 ? 0.012 * S : 0), c[2] + sa * (rSurf + rOff)]);
            const wRad = f < 0.25 ? (0.020 + f * 0.016) * S : (0.024 * (1 - (f - 0.25) / 0.75 * 0.86)) * S;
            sepalRadii.push(Math.max(0.003 * S, wRad));
        }
        const sepalGeo = makeTaperedTube(sepalPts, sepalRadii, 10, 6, {
            profile: 'ribbon',
            aspect: 0.34,
            normalHint: [ca, 0.15, sa]
        });
        animGroup.add(markNamedPart(makeMesh(`eggplant_sepal_${i + 1}`, sepalGeo, matCalyx)));
        sepalGeo.dispose();
    }

    const stemPts = [
        [crownCenter[0], crownCenter[1] + 0.018 * S, crownCenter[2]],
        [crownTop[0] - 0.004 * S, crownTop[1] + L.stemH * 0.32, crownTop[2] - 0.006 * S],
        [crownTop[0] - 0.016 * S, crownTop[1] + L.stemH * 0.68, crownTop[2] - 0.018 * S],
        [crownTop[0] - 0.034 * S, crownTop[1] + L.stemH * 0.95, crownTop[2] - 0.032 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStemBase * 1.18, L.rStemBase * 0.90, L.rStemTip * 1.08, L.rStemTip], 12, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('eggplant_stem', stemGeo, matStem)));
    stemGeo.dispose();

    const stemCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rStemBase * 1.48, 0],
        [L.rStemBase * 1.32, 0.014 * S],
        [L.rStemBase * 1.05, 0.022 * S],
        [0, 0.022 * S]
    ], 12);
    const stemCollar = makeMesh('eggplant_stem_collar', stemCollarGeo, matStem);
    stemCollar.position.set(crownTop[0], crownTop[1] + 0.012 * S, crownTop[2]);
    animGroup.add(stemCollar);
    stemCollarGeo.dispose();

    const stemTip = stemPts[3];
    const stemPrev = stemPts[2];
    const stemDir = new THREE.Vector3(stemTip[0] - stemPrev[0], stemTip[1] - stemPrev[1], stemTip[2] - stemPrev[2]).normalize();
    const pithGeo = makeLatheProfile([
        [0, -0.002 * S],
        [L.rStemTip * 0.88, -0.002 * S],
        [L.rStemTip * 0.82, 0.003 * S],
        [0, 0.004 * S]
    ], 10);
    const pithMesh = makeMesh('eggplant_stem_pith', pithGeo, matPith);
    pithMesh.position.set(stemTip[0], stemTip[1], stemTip[2]);
    pithMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), stemDir);
    animGroup.add(pithMesh);
    pithGeo.dispose();

    const dewSpecs = [
        [0.54, 0.42, 0.010],
        [0.42, 0.88, 0.008],
        [0.60, -0.78, 0.009],
        [0.48, 2.35, 0.009],
        [0.34, -2.10, 0.008]
    ];
    for (const [idx, [u, ang, rBaseDew]] of dewSpecs.entries()) {
        const c = evalBodyCenter(u);
        const rSurf = evalBodyRadius(u);
        const rDew = rBaseDew * S;
        const dewGeo = makeSmoothBlob(rDew, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.72, seed: 31 + idx });
        const dewMesh = makeMesh(`eggplant_dew_${idx + 1}`, dewGeo, matDew, false);
        dewMesh.position.set(c[0] + Math.cos(ang) * (rSurf - rDew * 0.22), c[1], c[2] + Math.sin(ang) * (rSurf - rDew * 0.22));
        dewMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(dewMesh);
        dewGeo.dispose();
    }

    if (hasHarvestTag) {
        const wrapY = crownTop[1] + 0.026 * S;
        const wrapX = crownTop[0] - 0.003 * S;
        const wrapZ = crownTop[2] - 0.004 * S;
        const rWrap = L.rStemBase * 1.16;
        const wrapPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            wrapPts.push([wrapX + Math.cos(a) * rWrap, wrapY + Math.sin(a * 2) * 0.002 * S, wrapZ + Math.sin(a) * rWrap]);
        }
        const wrapGeo = makeTaperedTube(wrapPts, 0.0048 * S, 16, 6, { closed: true, profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('eggplant_twine_wrap', wrapGeo, matTwine)));
        wrapGeo.dispose();

        const tagAng = 0.72;
        const knotX = wrapX + Math.cos(tagAng) * (rWrap + 0.004 * S);
        const knotZ = wrapZ + Math.sin(tagAng) * (rWrap + 0.004 * S);
        const knotGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.14, seed: 73 });
        const knotMesh = makeMesh('eggplant_twine_knot', knotGeo, matTwine);
        knotMesh.position.set(knotX, wrapY, knotZ);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const charmGeo = makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.06, seed: 89 });
        const charmMesh = markNamedPart(makeMesh('eggplant_charm_bead', charmGeo, matCharm));
        charmMesh.position.set(knotX + Math.cos(tagAng) * 0.009 * S, wrapY - 0.004 * S, knotZ + Math.sin(tagAng) * 0.009 * S);
        animGroup.add(charmMesh);
        charmGeo.dispose();

        const tagCenterY = L.eggBaseY + L.bodyH * 0.62;
        const maxSpanR = Math.max(evalBodyRadius(0.50), evalBodyRadius(0.62), evalBodyRadius(0.75)) + 0.022 * S;
        const refBody = evalBodyCenter(0.62);
        const tagX = refBody[0] + Math.cos(tagAng) * maxSpanR;
        const tagZ = refBody[2] + Math.sin(tagAng) * maxSpanR;
        const tagTopY = tagCenterY + 0.036 * S;

        const cordPts = [
            [knotX, wrapY, knotZ],
            [knotX + Math.cos(tagAng) * (maxSpanR * 0.45), wrapY - 0.028 * S, knotZ + Math.sin(tagAng) * (maxSpanR * 0.45)],
            [tagX, tagTopY + 0.024 * S, tagZ],
            [tagX, tagTopY - 0.004 * S, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('eggplant_twine_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(0.060 * S, 0.078 * S, 0.009 * S, 0.004 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('eggplant_harvest_tag', tagGeo, matTag));
        tagMesh.position.set(tagX, tagCenterY, tagZ);
        tagMesh.rotation.set(0.06, -tagAng + Math.PI * 0.5, 0.04);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.003 * S, -0.006 * S],
            [0.008 * S, -0.006 * S],
            [0.008 * S, 0.006 * S],
            [0.003 * S, 0.006 * S]
        ], 10));
        const grommetMesh = makeMesh('eggplant_tag_grommet', grommetGeo, matBrass);
        grommetMesh.position.set(tagX, tagTopY - 0.005 * S, tagZ);
        grommetMesh.rotation.set(Math.PI * 0.5, 0, tagAng - Math.PI * 0.5);
        animGroup.add(grommetMesh);
        grommetGeo.dispose();

        mountSurfaceDecal('eggplant_tag_decal', tagMesh, tagDecalMat, [0.052 * S, 0.066 * S], {
            face: '+z',
            surfaceOffset: 0.0025 * S,
            conformToSurface: 'auto'
        });
    }

    if (hasServingTray) {
        const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rTray * 0.90, 0],
            [L.rTray, L.trayH * 0.45],
            [L.rTray, L.trayH + 0.008 * S],
            [L.rTray * 0.93, L.trayH + 0.010 * S],
            [L.rTray * 0.89, L.trayH],
            [0, L.trayH]
        ], lodSeg(24, 16)));
        animGroup.add(markNamedPart(makeMesh('eggplant_harvest_tray', trayGeo, matTray)));
        trayGeo.dispose();

        const rindGeo = makeLatheProfile([
            [0, 0],
            [L.rSlice * 0.94, 0],
            [L.rSlice, L.sliceH * 0.35],
            [L.rSlice, L.sliceH * 0.72],
            [L.rSlice * 0.94, L.sliceH],
            [0, L.sliceH]
        ], lodSeg(18, 12));
        const rindMesh = markNamedPart(makeMesh('eggplant_slice_rind', rindGeo, matSkin));
        rindMesh.position.set(L.sliceX, L.trayH - 0.003 * S, L.sliceZ);
        animGroup.add(rindMesh);
        rindGeo.dispose();

        const fleshGeo = makeLatheProfile([
            [0, L.sliceH * 0.55],
            [L.rSlice * 0.89, L.sliceH * 0.55],
            [L.rSlice * 0.89, L.sliceH + 0.002 * S],
            [0, L.sliceH + 0.002 * S]
        ], lodSeg(16, 12));
        const fleshMesh = markNamedPart(makeMesh('eggplant_slice_flesh', fleshGeo, matFlesh));
        fleshMesh.position.set(L.sliceX, L.trayH - 0.003 * S, L.sliceZ);
        animGroup.add(fleshMesh);
        fleshGeo.dispose();

        mountSurfaceDecal('eggplant_slice_decal', fleshMesh, sliceDecalMat, [L.rSlice * 1.62, L.rSlice * 1.62], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0025 * S,
            conformToSurface: 'auto'
        });

        const herbConfigs = [
            { ax: -0.018 * S, az: 0.095 * S, yaw: 0.45, len: 0.072 * S },
            { ax: 0.042 * S, az: -0.105 * S, yaw: -2.15, len: 0.066 * S }
        ];
        for (const [hi, hc] of herbConfigs.entries()) {
            const cYaw = Math.cos(hc.yaw);
            const sYaw = Math.sin(hc.yaw);
            const leafPts = [
                [hc.ax, L.trayH - 0.002 * S, hc.az],
                [hc.ax + cYaw * hc.len * 0.35, L.trayH + 0.010 * S, hc.az + sYaw * hc.len * 0.35],
                [hc.ax + cYaw * hc.len * 0.72, L.trayH + 0.014 * S, hc.az + sYaw * hc.len * 0.72],
                [hc.ax + cYaw * hc.len, L.trayH + 0.006 * S, hc.az + sYaw * hc.len]
            ];
            const leafGeo = makeTaperedTube(leafPts, [0.004 * S, 0.020 * S, 0.018 * S, 0.003 * S], 8, 6, {
                profile: 'ribbon',
                aspect: 0.24,
                normalHint: [0, 1, 0]
            });
            animGroup.add(makeMesh(`eggplant_herb_leaf_${hi + 1}`, leafGeo, matHerb));
            leafGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.eggBaseY + L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_eggplant_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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