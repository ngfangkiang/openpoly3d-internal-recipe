// Asset: onion | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi culinary onion pickup with ribbed papery skin, peeled flesh reveal, rootlets, sprouting shoots, and optional oak board + sliced companion half.

export const meta = {
    id: 'onion',
    name: 'Culinary Onion',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'cooking_ingredient'],
    sceneTags: ['onion', 'vegetable', 'produce', 'food', 'culinary', 'kitchen', 'farm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'red', options: ['red', 'yellow', 'white', 'shallot'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.06 },
        hasGreenShoots: { type: 'boolean', group: 'structure', default: true },
        hasBoardAndSlice: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fresh Red Market Onion',
            values: { variety: 'red', accentColor: '', plumpness: 1.0, hasGreenShoots: true, hasBoardAndSlice: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Dried Shallot',
            values: { variety: 'shallot', accentColor: '', plumpness: 0.78, hasGreenShoots: false, hasBoardAndSlice: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Golden Harvest',
            values: { variety: 'yellow', accentColor: '', plumpness: 1.24, hasGreenShoots: true, hasBoardAndSlice: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Dew-Lit Hearth Ingredient',
            values: { variety: 'red', accentColor: '#00E5FF', plumpness: 1.06, hasGreenShoots: true, hasBoardAndSlice: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sprouting Pearl Onion',
            values: { variety: 'white', accentColor: '#FF9E2C', plumpness: 0.92, hasGreenShoots: true, hasBoardAndSlice: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['garlic_bulb', 'heirloom_tomato', 'artisan_sourdough_loaf', 'rustic_herb_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeCurvedPatch,
        wrapRibbonOnSurface, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['red', 'yellow', 'white', 'shallot'], 'red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.78, 1.24, 1.0);
    const hasGreenShoots = options.hasGreenShoots !== undefined ? Boolean(options.hasGreenShoots) : true;
    const hasBoardAndSlice = options.hasBoardAndSlice !== undefined ? Boolean(options.hasBoardAndSlice) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, plumpness, hasGreenShoots, hasBoardAndSlice, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        red: {
            skin: '#8F2D56', rib: '#6A1C3E', flesh: '#F4D8E6', ring: '#9E3361',
            husk: '#A97854', shoot: '#4FA348', shootTip: '#76C957', twine: '#C93B4B', dew: '#7CEBFF'
        },
        yellow: {
            skin: '#C98A3C', rib: '#9E6222', flesh: '#FFF4D8', ring: '#D9A657',
            husk: '#B68A55', shoot: '#4A9C44', shootTip: '#79C455', twine: '#D4A24C', dew: '#FFE08A'
        },
        white: {
            skin: '#EAE5D7', rib: '#CFC6B2', flesh: '#FCFAF4', ring: '#DDD6C3',
            husk: '#B8A68A', shoot: '#52AA4A', shootTip: '#84D162', twine: '#3B8C5A', dew: '#9AE6FF'
        },
        shallot: {
            skin: '#B56345', rib: '#843F29', flesh: '#F7DFD2', ring: '#C27154',
            husk: '#9C6B47', shoot: '#469642', shootTip: '#72BD56', twine: '#C95A3B', dew: '#FFB870'
        }
    };
    const pal = PALETTES[variety] || PALETTES.red;
    const dewHex = resolveHex(accentColor, pal.dew);
    const twineHex = resolveHex(accentColor, pal.twine);

    const rBulbVal = 0.112 * plumpness * S;
    const bodyHVal = (0.215 / Math.pow(plumpness, 0.25)) * S;
    const rSliceVal = 0.062 * S;
    const boardHVal = hasBoardAndSlice ? 0.026 * S : 0;
    const onionXVal = hasBoardAndSlice ? -rBulbVal * 0.44 : 0;
    const onionZVal = hasBoardAndSlice ? -0.012 * S : 0;
    const sliceXVal = onionXVal + rBulbVal + rSliceVal + 0.022 * S;
    const sliceZVal = 0.040 * S;
    const boardWVal = (rBulbVal * 2 + rSliceVal * 2 + 0.115 * S);
    const boardDVal = Math.max(rBulbVal * 2.38, 0.29 * S);
    const boardCXVal = (onionXVal - rBulbVal + sliceXVal + rSliceVal) * 0.5;

    const L = strictLayout({
        S,
        rBulb: rBulbVal,
        bodyH: bodyHVal,
        neckH: 0.044 * S,
        rNeck: 0.026 * S,
        rRoot: rBulbVal * 0.34,
        rSlice: rSliceVal,
        sliceH: 0.042 * S,
        boardH: boardHVal,
        boardW: boardWVal,
        boardD: boardDVal,
        boardCX: boardCXVal,
        onionX: onionXVal,
        onionZ: onionZVal,
        baseY: hasBoardAndSlice ? boardHVal - 0.005 * S : 0,
        sliceX: sliceXVal,
        sliceZ: sliceZVal,
        shootH: 0.145 * S,
        rDew: 0.0075 * S
    });

    const matSkin = makeMat('mat_onion_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matRib = makeMat('mat_onion_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.58, metalness: 0.01, aoMode: 'warm'
    });
    const matFlesh = makeMat('mat_onion_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matHusk = makeMat('mat_onion_husk', 'wood_natural', {
        color: pal.husk, roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matShoot = makeMat('mat_onion_shoot', 'organic_skin', {
        color: pal.shoot, roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matTwine = makeMat('mat_onion_twine', 'cloth_accent', {
        color: twineHex, roughness: 0.78, metalness: 0.0, microKind: 'woven_basket'
    });
    const matBoard = makeMat('mat_oak_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDew = makeMat('mat_onion_dew', 'emissive_core', {
        color: dewHex, roughness: 0.10, metalness: 0.06,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.08,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const decalSliceMat = makeCanvasDecal('mat_onion_slice_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        ctx.fillStyle = pal.flesh;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 1; i <= 5; i++) {
            const rr = rad * (i / 5.3);
            ctx.strokeStyle = i === 5 ? pal.skin : pal.ring;
            ctx.lineWidth = i === 5 ? w * 0.042 : w * 0.022;
            ctx.beginPath();
            ctx.arc(cx, cy, rr, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF9EC';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.16, metalness: 0.02 });

    const decalTagMat = makeCanvasDecal('mat_onion_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F6E7C8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A4A28';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#4A2B15';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.36, w - 40);
        ctx.fillStyle = pal.skin;
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('FARM', w * 0.5, h * 0.68, w - 40);
    }, { width: 256, height: 192, roughness: 0.78, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.red;
        const dHex = rHex(applied.accentColor, p.dew);
        const tHex = rHex(applied.accentColor, p.twine);
        if (matByName.mat_onion_skin) matByName.mat_onion_skin.color.set(p.skin);
        if (matByName.mat_onion_rib) matByName.mat_onion_rib.color.set(p.rib);
        if (matByName.mat_onion_flesh) matByName.mat_onion_flesh.color.set(p.flesh);
        if (matByName.mat_onion_husk) matByName.mat_onion_husk.color.set(p.husk);
        if (matByName.mat_onion_shoot) matByName.mat_onion_shoot.color.set(p.shoot);
        if (matByName.mat_onion_twine) matByName.mat_onion_twine.color.set(tHex);
        if (matByName.mat_onion_dew) {
            matByName.mat_onion_dew.color.set(dHex);
            setDayEmissive(matByName.mat_onion_dew, dHex, 0.08);
            setNightEmissive(matByName.mat_onion_dew, dHex, 1.25);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        const belly = Math.pow(Math.sin(Math.pow(u, 0.78) * Math.PI), 0.82);
        const base = L.rRoot * (1 - u) + L.rNeck * u;
        return base + (L.rBulb - base) * belly;
    };

    // 1. Primary Hero Onion Bulb
    const bulbProfile = [[0, 0]];
    const profileSteps = 14;
    for (let i = 0; i <= profileSteps; i++) {
        const y = (i / profileSteps) * L.bodyH;
        bulbProfile.push([evalOuterR(y), y]);
    }
    bulbProfile.push([L.rNeck * 0.96, L.bodyH + L.neckH * 0.55]);
    bulbProfile.push([L.rNeck * 0.88, L.bodyH + L.neckH]);
    bulbProfile.push([0, L.bodyH + L.neckH]);

    const bulbGeo = makeLatheProfile(bulbProfile, lodSeg(22, 14));
    const bulbMesh = markNamedPart(makeMesh('onion_bulb_body', bulbGeo, matSkin));
    bulbMesh.position.set(L.onionX, L.baseY, L.onionZ);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    // 2. Sculpted Vertical Skin Ridges (8 meridians wrapping bulb)
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.18;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const y = 0.012 * S + t * (L.bodyH - 0.016 * S);
            const r = evalOuterR(y) + 0.0018 * S;
            pts.push([L.onionX + c * r, L.baseY + y, L.onionZ + s * r]);
            rads.push((0.0028 + 0.0022 * Math.sin(t * Math.PI)) * S);
        }
        const ribGeo = makeTaperedTube(pts, rads, lodSeg(10, 6), 5, { profile: 'd_trim' });
        animGroup.add(makeMesh(`onion_skin_rib_${i + 1}`, ribGeo, matRib));
        ribGeo.dispose();
    }

    // 3. Asymmetric Hero Detail: Peeled Papery Skin Flake + Glossy Inner Flesh Reveal
    const peelY = L.bodyH * 0.48;
    const peelAng = 0.52;
    const rPeel = evalOuterR(peelY);
    const fleshPatchGeo = makeCurvedPatch(0.056 * S, 0.088 * S, 0.006 * S, 0.014 * S, 0.010 * S, { segX: 6, segY: 6, oval: 0.85 });
    const fleshPatch = markNamedPart(makeMesh('onion_inner_flesh_patch', fleshPatchGeo, matFlesh));
    fleshPatch.position.set(L.onionX + Math.sin(peelAng) * (rPeel + 0.001 * S), L.baseY + peelY, L.onionZ + Math.cos(peelAng) * (rPeel + 0.001 * S));
    fleshPatch.rotation.set(0.06, peelAng, 0.08);
    animGroup.add(fleshPatch);
    fleshPatchGeo.dispose();

    const peelCurlGeo = makeCurvedPatch(0.044 * S, 0.076 * S, 0.004 * S, -0.016 * S, 0.012 * S, { segX: 6, segY: 6, oval: 0.72 });
    const peelCurl = markNamedPart(makeMesh('onion_peel_curl', peelCurlGeo, matHusk));
    peelCurl.position.set(L.onionX + Math.sin(peelAng + 0.28) * (rPeel + 0.011 * S), L.baseY + peelY - 0.006 * S, L.onionZ + Math.cos(peelAng + 0.28) * (rPeel + 0.011 * S));
    peelCurl.rotation.set(0.18, peelAng + 0.62, -0.22);
    animGroup.add(peelCurl);
    peelCurlGeo.dispose();

    // 4. Basal Root Disc & 6 Fibrous Curled Rootlets
    const rootDiscGeo = makeLatheProfile([
        [0, 0], [L.rRoot * 1.06, 0], [L.rRoot * 1.12, 0.012 * S], [L.rRoot * 0.92, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(14, 10));
    const rootDisc = markNamedPart(makeMesh('onion_root_plate', rootDiscGeo, matHusk));
    rootDisc.position.set(L.onionX, L.baseY, L.onionZ);
    animGroup.add(rootDisc);
    rootDiscGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + (rand() - 0.5) * 0.35;
        const c = Math.cos(a), s = Math.sin(a);
        const reach = (0.024 + rand() * 0.014) * S;
        const rootPts = [
            [L.onionX + c * L.rRoot * 0.75, L.baseY + 0.008 * S, L.onionZ + s * L.rRoot * 0.75],
            [L.onionX + c * (L.rRoot + reach * 0.55), L.baseY + 0.005 * S, L.onionZ + s * (L.rRoot + reach * 0.55)],
            [L.onionX + c * (L.rRoot + reach) - s * 0.007 * S, L.baseY + 0.009 * S, L.onionZ + s * (L.rRoot + reach) + c * 0.007 * S]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.0042 * S, 0.0028 * S, 0.0014 * S], 6, 4);
        animGroup.add(makeMesh(`onion_rootlet_${i + 1}`, rootGeo, matHusk));
        rootGeo.dispose();
    }

    // 5. Neck Collar & Twine Binding
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.85, L.bodyH + 0.004 * S], [L.rNeck * 1.18, L.bodyH + 0.012 * S],
        [L.rNeck * 1.14, L.bodyH + L.neckH * 0.85], [L.rNeck * 0.82, L.bodyH + L.neckH * 0.92]
    ], lodSeg(14, 10)));
    const neckCollar = markNamedPart(makeMesh('onion_neck_collar', neckCollarGeo, matHusk));
    neckCollar.position.set(L.onionX, L.baseY, L.onionZ);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const twineGeo = wrapRibbonOnSurface(L.rNeck * 1.16, L.bodyH + 0.010 * S, L.bodyH + L.neckH * 0.72, {
        turns: 2.5, samples: 28, thickness: 0.0045 * S, width: 0.007 * S, profile: 'round'
    });
    const twineMesh = markNamedPart(makeMesh('onion_twine_wrap', twineGeo, matTwine));
    twineMesh.position.set(L.onionX, L.baseY, L.onionZ);
    animGroup.add(twineMesh);
    twineGeo.dispose();

    // 6. Structure Knob #1: Lush Sprouting Green Shoots + Dew Droplets vs Dried Twisted Stem
    const neckTopY = L.baseY + L.bodyH + L.neckH * 0.85;
    if (hasGreenShoots) {
        const shootSpecs = [
            { dx: 0.004, dz: 0.003, leanX: 0.032, leanZ: 0.022, h: 1.00, r0: 0.0135 },
            { dx: -0.006, dz: 0.004, leanX: -0.042, leanZ: 0.018, h: 0.86, r0: 0.0115 },
            { dx: 0.002, dz: -0.006, leanX: 0.016, leanZ: -0.038, h: 0.92, r0: 0.0120 },
            { dx: -0.004, dz: -0.004, leanX: -0.022, leanZ: -0.026, h: 0.72, r0: 0.0100 }
        ];
        for (const [idx, sp] of shootSpecs.entries()) {
            const sh = L.shootH * sp.h;
            const jitterX = (rand() - 0.5) * 0.008 * S;
            const jitterZ = (rand() - 0.5) * 0.008 * S;
            const pts = [
                [L.onionX + sp.dx * S, neckTopY - 0.018 * S, L.onionZ + sp.dz * S],
                [L.onionX + (sp.dx + sp.leanX * 0.35) * S, neckTopY + sh * 0.42, L.onionZ + (sp.dz + sp.leanZ * 0.35) * S],
                [L.onionX + (sp.dx + sp.leanX * 0.82) * S + jitterX, neckTopY + sh * 0.78, L.onionZ + (sp.dz + sp.leanZ * 0.82) * S + jitterZ],
                [L.onionX + (sp.dx + sp.leanX * 1.18) * S + jitterX, neckTopY + sh, L.onionZ + (sp.dz + sp.leanZ * 1.18) * S + jitterZ]
            ];
            const shootGeo = makeTaperedTube(pts, [sp.r0 * S, sp.r0 * 0.86 * S, sp.r0 * 0.52 * S, 0.0022 * S], lodSeg(10, 7), 6);
            animGroup.add(markNamedPart(makeMesh(`onion_shoot_${idx + 1}`, shootGeo, matShoot)));
            shootGeo.dispose();
        }

        // Localized glossy dew droplets (<= 10% emissive accent in nightMode)
        const dewGeo = new THREE.SphereGeometry(L.rDew, 8, 6);
        const dewCoords = [
            [L.onionX + 0.022 * S, neckTopY + L.shootH * 0.52, L.onionZ + 0.016 * S, 1.0],
            [L.onionX - 0.026 * S, neckTopY + L.shootH * 0.44, L.onionZ + 0.014 * S, 0.82],
            [L.onionX + Math.sin(peelAng) * (rPeel + 0.005 * S), L.baseY + peelY + 0.018 * S, L.onionZ + Math.cos(peelAng) * (rPeel + 0.005 * S), 0.78]
        ];
        for (const [di, dx, dy, dz, ds] of dewCoords.map((c, idx) => [idx + 1, ...c])) {
            const dew = makeMesh(`onion_dew_drop_${di}`, dewGeo, matDew, false);
            dew.position.set(dx, dy, dz);
            dew.scale.set(ds, ds * 1.22, ds);
            animGroup.add(dew);
        }
        dewGeo.dispose();
    } else {
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.4;
            const c = Math.cos(a), s = Math.sin(a);
            const dryPts = [
                [L.onionX + c * 0.005 * S, neckTopY - 0.012 * S, L.onionZ + s * 0.005 * S],
                [L.onionX + c * 0.014 * S, neckTopY + 0.024 * S, L.onionZ + s * 0.014 * S],
                [L.onionX + c * 0.028 * S - s * 0.010 * S, neckTopY + 0.044 * S, L.onionZ + s * 0.028 * S + c * 0.010 * S]
            ];
            const dryGeo = makeTaperedTube(dryPts, [0.0075 * S, 0.0046 * S, 0.0018 * S], 7, 5);
            animGroup.add(makeMesh(`onion_dry_stem_${i + 1}`, dryGeo, matHusk));
            dryGeo.dispose();
        }
    }

    // 7. Structure Knob #2: Rustic Oak Cutting Board + Sliced Companion Half & Rings + Market Tag
    let boardMesh = null;
    if (hasBoardAndSlice) {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, { segments: 2, smoothness: 2.35 }));
        boardMesh = markNamedPart(makeMesh('onion_oak_board', boardGeo, matBoard));
        boardMesh.position.set(L.boardCX, L.boardH * 0.5, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const handleW = 0.068 * S;
        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleW, L.boardH * 0.86, 0.072 * S, 0.008 * S, { segments: 2, smoothness: 2.3 }));
        const handleMesh = makeMesh('onion_board_handle', handleGeo, matBoard);
        handleMesh.position.set(L.boardCX - L.boardW * 0.5 - handleW * 0.36, L.boardH * 0.5, 0);
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.010 * S, 0], [0.018 * S, 0], [0.018 * S, L.boardH * 0.96], [0.010 * S, L.boardH * 0.96], [0.010 * S, 0]
        ], 12));
        const grommet = makeMesh('onion_board_grommet', grommetGeo, matBrass);
        grommet.position.set(L.boardCX - L.boardW * 0.5 - handleW * 0.44, L.boardH * 0.04, 0);
        animGroup.add(grommet);
        grommetGeo.dispose();

        // Sliced companion half-onion with concentric ring decal on flat +Y cap
        const sliceGeo = makeLatheProfile([
            [0, 0], [L.rSlice * 0.55, 0], [L.rSlice * 0.94, L.sliceH * 0.48], [L.rSlice, L.sliceH], [0, L.sliceH]
        ], lodSeg(18, 12));
        const sliceMesh = markNamedPart(makeMesh('onion_slice_half', sliceGeo, matSkin));
        sliceMesh.position.set(L.sliceX, L.boardH - 0.004 * S, L.sliceZ);
        animGroup.add(sliceMesh);
        sliceGeo.dispose();

        mountSurfaceDecal('onion_slice_rings_decal', sliceMesh, decalSliceMat, [L.rSlice * 1.80, L.rSlice * 1.80], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0035, conformToSurface: false
        });

        // Two glossy loose sliced onion rings resting on the board back-right
        const ringGeo = makeLatheProfile([
            [0.022 * S, 0], [0.032 * S, 0], [0.032 * S, 0.010 * S], [0.022 * S, 0.010 * S], [0.022 * S, 0]
        ], 14);
        const ring1 = makeMesh('onion_ring_1', ringGeo, matFlesh);
        ring1.position.set(L.sliceX - 0.012 * S, L.boardH - 0.002 * S, -0.068 * S);
        ring1.rotation.y = 0.35;
        animGroup.add(ring1);

        const ring2 = makeMesh('onion_ring_2', ringGeo, matFlesh);
        ring2.position.set(L.sliceX + 0.022 * S, L.boardH + 0.005 * S, -0.052 * S);
        ring2.rotation.set(0.16, -0.45, -0.14);
        animGroup.add(ring2);
        ringGeo.dispose();

        // Rustic market parchment tag anchored clearly outside bulb radius
        const tagAng = -0.68;
        const tagR = L.rBulb + 0.018 * S;
        const tagX = L.onionX + Math.sin(tagAng) * tagR;
        const tagZ = L.onionZ + Math.cos(tagAng) * tagR;
        const tagY = L.baseY + L.bodyH * 0.56;

        const tagStrGeo = makeTaperedTube([
            [L.onionX + Math.sin(tagAng) * L.rNeck * 1.12, L.baseY + L.bodyH + 0.018 * S, L.onionZ + Math.cos(tagAng) * L.rNeck * 1.12],
            [L.onionX + Math.sin(tagAng) * (L.rBulb + 0.012 * S), L.baseY + L.bodyH * 0.84, L.onionZ + Math.cos(tagAng) * (L.rBulb + 0.012 * S)],
            [tagX, tagY + 0.020 * S, tagZ]
        ], 0.0028 * S, 8, 4);
        animGroup.add(makeMesh('onion_tag_string', tagStrGeo, matTwine));
        tagStrGeo.dispose();

        const tagGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.007 * S, 0.0025 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('onion_market_tag', tagGeo, matHusk));
        tagMesh.position.set(tagX, tagY, tagZ);
        tagMesh.rotation.set(0.08, tagAng, -0.06);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('onion_market_tag_decal', tagMesh, decalTagMat, [0.048 * S, 0.036 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0040, conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [L.onionX, L.baseY + L.bodyH * 0.5, L.onionZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(bulbMesh, { name: 'col_onion_bulb', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    if (boardMesh) {
        addAutoCollider(boardMesh, { name: 'col_onion_board', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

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