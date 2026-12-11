// Asset: artisan_baguette | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted Parisian baguette with diagonal crust scores, kraft wrap decal, oak board & buttered slices.

export const meta = {
    id: 'artisan_baguette',
    name: 'Artisan French Baguette',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['baguette', 'bread', 'bakery', 'food', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bakeStyle: { type: 'select', group: 'style', default: 'golden_classic', options: ['golden_classic', 'rustic_charred', 'brioche_glaze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loafLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.66, step: 0.04 },
        slashCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        presentation: { type: 'select', group: 'structure', default: 'board_wrapped', options: ['bare_loaf', 'paper_wrapped', 'board_wrapped'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Boulangerie', values: { bakeStyle: 'golden_classic', accentColor: '', loafLength: 0.54, slashCount: 5, presentation: 'board_wrapped', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Demi-Baguette', values: { bakeStyle: 'golden_classic', accentColor: '', loafLength: 0.42, slashCount: 3, presentation: 'bare_loaf', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Feast Loaf', values: { bakeStyle: 'brioche_glaze', accentColor: '#D4A24C', loafLength: 0.66, slashCount: 7, presentation: 'board_wrapped', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Warm Oven Glow', values: { bakeStyle: 'rustic_charred', accentColor: '#FF9E2C', loafLength: 0.58, slashCount: 6, presentation: 'board_wrapped', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Market Paper Wrap', values: { bakeStyle: 'rustic_charred', accentColor: '#C93B4B', loafLength: 0.54, slashCount: 5, presentation: 'paper_wrapped', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['butter_croissant_plate', 'artisan_cheese_wheel', 'cozy_bakery_basket', 'ceramic_espresso_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bakeStyle = pick(options.bakeStyle, ['golden_classic', 'rustic_charred', 'brioche_glaze'], 'golden_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loafLength = clamp(options.loafLength, 0.42, 0.66, 0.54);
    const slashCount = clampInt(options.slashCount, 3, 7, 5);
    const presentation = pick(options.presentation, ['bare_loaf', 'paper_wrapped', 'board_wrapped'], 'board_wrapped');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ bakeStyle, accentColor, loafLength, slashCount, presentation, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const hasPaperWrap = presentation === 'paper_wrapped' || presentation === 'board_wrapped';
    const hasBoardAndSlices = presentation === 'board_wrapped';

    const PALETTES = {
        golden_classic: { crust: '#C8843B', ear: '#8E4E1E', crumb: '#F7E3B5', flour: '#F5EDE0', accent: '#C93B4B', crustRough: 0.78 },
        rustic_charred: { crust: '#A86228', ear: '#5E2E10', crumb: '#EED6A4', flour: '#EFE6D8', accent: '#3B6E4C', crustRough: 0.84 },
        brioche_glaze: { crust: '#D99438', ear: '#A9611C', crumb: '#FCE8B2', flour: '#FAF2E1', accent: '#2F6FD6', crustRough: 0.52 }
    };
    const pal = PALETTES[bakeStyle] || PALETTES.golden_classic;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, '#FF9E2C');

    const loafLen = loafLength * S;
    const boardH = hasBoardAndSlices ? 0.024 * S : 0;
    const rLoafZ = 0.048 * S;
    const rLoafY = 0.044 * S;
    const loafCenterY = boardH + rLoafY * 0.76 - (hasBoardAndSlices ? 0.003 * S : 0);
    const loafCenterZ = hasBoardAndSlices ? -0.044 * S : 0;
    const wrapLeftX = -loafLen * 0.30;
    const wrapRightX = -loafLen * 0.02;

    const L = strictLayout({
        S,
        loafLen,
        halfLen: loafLen * 0.5,
        rLoafZ,
        rLoafY,
        loafCenterY,
        loafCenterZ,
        wrapLeftX,
        wrapRightX,
        wrapMidX: (wrapLeftX + wrapRightX) * 0.5,
        rSleevePad: 0.009 * S,
        boardW: loafLen + 0.13 * S,
        boardD: 0.25 * S,
        boardH,
        handleLen: 0.095 * S,
        pickupCenterY: loafCenterY + rLoafY * 0.25
    });

    const matCrust = makeMat('mat_baguette_crust', 'organic_skin', {
        color: pal.crust, roughness: pal.crustRough, metalness: 0.02,
        aoMode: 'warm', microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matEar = makeMat('mat_baguette_ear', 'organic_skin', {
        color: pal.ear, roughness: Math.max(0.46, pal.crustRough - 0.10), metalness: 0.02, aoMode: 'warm'
    });
    const matCrumb = makeMat('mat_baguette_crumb', 'organic_skin', {
        color: pal.crumb, roughness: 0.88, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matFlour = makeMat('mat_flour_dust', 'organic_skin', {
        color: pal.flour, roughness: 0.92, metalness: 0.0, aoMode: 'warm'
    });
    const matSeed = makeMat('mat_sesame_seed', 'organic_skin', {
        color: '#E8CFA0', roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matPaper = makeMat('mat_paper_wrap', 'cloth_accent', {
        color: '#E7D4B6', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTwine = makeMat('mat_baker_twine', 'secondary_trim', {
        color: accentHex, roughness: 0.82, metalness: 0.0
    });
    const matSeal = makeMat('mat_wax_seal', 'secondary_trim', {
        color: accentHex, roughness: 0.24, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.20
    });
    const matSealCore = makeMat('mat_seal_core', 'emissive_core', {
        color: '#E6B84C', roughness: 0.18, metalness: 0.48,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matOak = makeMat('mat_oak_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matWalnut = makeMat('mat_walnut_handle', 'wood_natural', {
        color: '#5E3B20', roughness: 0.66, metalness: 0.04, microKind: 'wood'
    });
    const matButter = makeMat('mat_butter_pat', 'primary_surface', {
        color: '#F7D560', roughness: 0.14, metalness: 0.02,
        aoMode: 'warm', clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matHerb = makeMat('mat_herb_rosemary', 'organic_skin', {
        color: '#3B8C5A', roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_steel_blade', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });

    const matBoulangerieDecal = makeCanvasDecal('mat_boulangerie_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(247, 236, 214, 0.92)';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.fillStyle = '#5A3418';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.42, w - 96);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('PAIN ARTISANAL · PARIS', w * 0.5, h * 0.68, w - 108);
        ctx.strokeStyle = '#C8843B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.55);
        ctx.lineTo(w * 0.76, h * 0.55);
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.80, metalness: 0.0, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.bakeStyle] || PALETTES.golden_classic;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_baguette_crust) {
            matByName.mat_baguette_crust.color.set(p.crust);
            setBasePbr(matByName.mat_baguette_crust, { roughness: p.crustRough });
        }
        if (matByName.mat_baguette_ear) matByName.mat_baguette_ear.color.set(p.ear);
        if (matByName.mat_baguette_crumb) matByName.mat_baguette_crumb.color.set(p.crumb);
        if (matByName.mat_flour_dust) matByName.mat_flour_dust.color.set(p.flour);
        if (matByName.mat_baker_twine) matByName.mat_baker_twine.color.set(aHex);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(aHex);
        if (matByName.mat_seal_core) setNightEmissive(matByName.mat_seal_core, gHex, 1.25);
    });

    // D-shaped hearth baguette cross-section (px = Z width, py = Y height; flat bottom, domed crown)
    const breadProfile = [];
    const profSegs = 14;
    for (let i = 0; i < profSegs; i++) {
        const a = (i / profSegs) * Math.PI * 2;
        const px = Math.cos(a);
        const rawY = Math.sin(a);
        const py = rawY < 0 ? rawY * 0.76 : rawY * 1.02;
        breadProfile.push([px, py]);
    }

    const evalLoafScale = (t) => {
        const d = Math.abs(t - 0.5) * 2;
        if (d > 0.96) return 0.14;
        if (d > 0.86) return 0.56 + (0.96 - d) * 3.0;
        if (d > 0.70) return 0.86 + (0.86 - d) * 0.875;
        return 1.0 - 0.05 * Math.pow(d / 0.70, 2);
    };

    const loafStations = [0, 0.04, 0.10, 0.22, 0.36, 0.50, 0.64, 0.78, 0.90, 0.96, 1.0].map((t) => {
        const sc = evalLoafScale(t);
        return { t, profile: breadProfile, scaleX: L.rLoafZ * sc, scaleY: L.rLoafY * sc };
    });
    const loafPath = [
        [-L.halfLen, L.loafCenterY, L.loafCenterZ],
        [-L.halfLen * 0.5, L.loafCenterY + 0.003 * S, L.loafCenterZ],
        [0, L.loafCenterY + 0.005 * S, L.loafCenterZ],
        [L.halfLen * 0.5, L.loafCenterY + 0.003 * S, L.loafCenterZ],
        [L.halfLen, L.loafCenterY, L.loafCenterZ]
    ];

    const loafGeo = makeLoftSurface(loafPath, loafStations, {
        tubularSeg: lodSeg(28, 16), radialSeg: lodSeg(16, 10),
        normalHint: [0, 0, -1], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const loafMesh = makeMesh('baguette_loaf_body', loafGeo, matCrust);
    animGroup.add(markNamedPart(loafMesh));
    loafGeo.dispose();

    const evalLoafArchY = (x) => {
        const u = Math.min(1, Math.abs(x) / L.halfLen);
        return L.loafCenterY + 0.005 * S * (1 - u * u);
    };

    // Diagonal sculpted baker's slashes (grignes) across exposed crown
    const slashStartX = hasPaperWrap ? L.wrapRightX + 0.024 * S : -L.halfLen * 0.74;
    const slashEndX = L.halfLen * 0.74;
    const slashSpan = Math.max(0.08 * S, slashEndX - slashStartX);

    for (let i = 0; i < slashCount; i++) {
        const frac = slashCount === 1 ? 0.5 : i / (slashCount - 1);
        const sx = slashStartX + frac * slashSpan;
        const t = (sx + L.halfLen) / L.loafLen;
        const sc = evalLoafScale(t);
        const topY = evalLoafArchY(sx) + L.rLoafY * 1.02 * sc;
        const slashLen = Math.min(0.068 * S, (slashSpan / Math.max(2, slashCount)) * 1.25) * sc;
        const slashYaw = -0.52 + (rand() - 0.5) * 0.08;

        const crumbGeo = makeSmoothBlob(0.016 * S, {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2,
            scaleX: slashLen / (0.032 * S), scaleY: 0.42, scaleZ: 0.85, seed: 31 + i * 7
        });
        const crumbMesh = makeMesh(`baguette_slash_crumb_${i + 1}`, crumbGeo, matCrumb);
        crumbMesh.position.set(sx, topY - 0.002 * S, L.loafCenterZ);
        crumbMesh.rotation.set(0.04, slashYaw, (rand() - 0.5) * 0.05);
        animGroup.add(crumbMesh);
        crumbGeo.dispose();

        const earPts = [
            [-slashLen * 0.46, 0.001 * S, -0.006 * S],
            [-slashLen * 0.14, 0.007 * S, -0.011 * S],
            [slashLen * 0.16, 0.008 * S, -0.011 * S],
            [slashLen * 0.46, 0.001 * S, -0.005 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.003 * S, 0.007 * S, 0.007 * S, 0.003 * S], 10, 6, { profile: 'd_trim' });
        const earMesh = makeMesh(`baguette_slash_ear_${i + 1}`, earGeo, matEar);
        earMesh.position.set(sx, topY - 0.001 * S, L.loafCenterZ);
        earMesh.rotation.set(0.04, slashYaw, 0);
        animGroup.add(earMesh);
        earGeo.dispose();
    }

    // Artisanal flour dusting patches & toasted sesame seeds on both front & back slopes
    const flourSpots = hasPaperWrap
        ? [[0.06, 0.30, 0.022], [0.22, -0.35, 0.020], [0.34, 0.25, 0.018], [-0.39, -0.22, 0.017]]
        : [[-0.28, 0.30, 0.022], [-0.06, -0.32, 0.024], [0.16, 0.28, 0.021], [0.34, -0.26, 0.018]];
    for (let i = 0; i < flourSpots.length; i++) {
        const [uX, zBias, rF] = flourSpots[i];
        const fx = uX * L.loafLen;
        const sc = evalLoafScale((fx + L.halfLen) / L.loafLen);
        const fGeo = makeSmoothBlob(rF * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.35, scaleY: 0.16, scaleZ: 0.95, seed: 71 + i * 11 });
        const fMesh = makeMesh(`baguette_flour_patch_${i + 1}`, fGeo, matFlour, false);
        fMesh.position.set(fx, evalLoafArchY(fx) + L.rLoafY * 0.96 * sc, L.loafCenterZ + L.rLoafZ * zBias * sc);
        fMesh.rotation.set(zBias * 0.55, (rand() - 0.5) * 0.8, 0);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    const seedGeo = makeSmoothBlob(0.0042 * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 1.45, scaleY: 0.45, scaleZ: 0.85, seed: 97 });
    const seedSpots = hasPaperWrap
        ? [[0.03, 0.42], [0.11, -0.44], [0.19, 0.46], [0.27, -0.40], [0.35, 0.36], [-0.38, 0.34]]
        : [[-0.32, 0.40], [-0.18, -0.44], [-0.04, 0.45], [0.10, -0.42], [0.24, 0.42], [0.36, -0.36]];
    for (let i = 0; i < seedSpots.length; i++) {
        const [uX, zBias] = seedSpots[i];
        const sx = uX * L.loafLen;
        const sc = evalLoafScale((sx + L.halfLen) / L.loafLen);
        const seedMesh = makeMesh(`baguette_seed_${i + 1}`, seedGeo, matSeed, false);
        seedMesh.position.set(sx, evalLoafArchY(sx) + L.rLoafY * 0.92 * sc, L.loafCenterZ + L.rLoafZ * zBias * sc);
        seedMesh.rotation.set(zBias * 0.65, rand() * Math.PI, 0);
        animGroup.add(seedMesh);
    }
    seedGeo.dispose();

    // Parisian Kraft Paper Sleeve, Baker's Twine, Wax Seal & 512px Boulangerie Decal
    if (hasPaperWrap) {
        const wrapStations = [0, 0.08, 0.50, 0.92, 1.0].map((t) => {
            const xAt = L.wrapLeftX + t * (L.wrapRightX - L.wrapLeftX);
            const loafSc = evalLoafScale((xAt + L.halfLen) / L.loafLen);
            const cuffFlare = (t === 0 || t === 1) ? 0.0035 * S : 0;
            return {
                t,
                profile: breadProfile,
                scaleX: L.rLoafZ * loafSc + L.rSleevePad + cuffFlare,
                scaleY: L.rLoafY * loafSc + L.rSleevePad + cuffFlare
            };
        });
        const wrapPath = [
            [L.wrapLeftX, evalLoafArchY(L.wrapLeftX), L.loafCenterZ],
            [L.wrapMidX, evalLoafArchY(L.wrapMidX), L.loafCenterZ],
            [L.wrapRightX, evalLoafArchY(L.wrapRightX), L.loafCenterZ]
        ];
        const sleeveGeo = makeLoftSurface(wrapPath, wrapStations, {
            tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(16, 10),
            normalHint: [0, 0, -1], binormalHint: [0, 1, 0], smoothCapNormals: false
        });
        const sleeveMesh = makeMesh('paper_wrap_sleeve', sleeveGeo, matPaper);
        animGroup.add(markNamedPart(sleeveMesh));
        sleeveGeo.dispose();

        // Folded kraft seam flap on rear-top shoulder (back_34 detail)
        const seamGeo = makeRoundedBox((L.wrapRightX - L.wrapLeftX) * 0.96, 0.005 * S, 0.020 * S, 0.002 * S, 1, 2.2);
        const seamMesh = makeMesh('paper_wrap_seam_flap', seamGeo, matPaper);
        seamMesh.position.set(L.wrapMidX, evalLoafArchY(L.wrapMidX) + L.rLoafY + L.rSleevePad * 0.72, L.loafCenterZ - L.rLoafZ * 0.55);
        seamMesh.rotation.x = -0.58;
        animGroup.add(seamMesh);
        seamGeo.dispose();

        // Baker's twine loop hugging sleeve midpoint
        const midSc = evalLoafScale((L.wrapMidX + L.halfLen) / L.loafLen);
        const rTwineZ = L.rLoafZ * midSc + L.rSleevePad + 0.003 * S;
        const rTwineY = L.rLoafY * midSc + L.rSleevePad + 0.003 * S;
        const twinePts = [];
        const twineSteps = 20;
        for (let i = 0; i <= twineSteps; i++) {
            const a = (i / twineSteps) * Math.PI * 2;
            const py = Math.sin(a) < 0 ? Math.sin(a) * 0.76 : Math.sin(a) * 1.02;
            twinePts.push([L.wrapMidX, evalLoafArchY(L.wrapMidX) + py * rTwineY, L.loafCenterZ + Math.cos(a) * rTwineZ]);
        }
        const twineGeo = makeTaperedTube(twinePts, 0.0035 * S, 20, 6, { closed: true });
        animGroup.add(markNamedPart(makeMesh('paper_wrap_twine', twineGeo, matTwine)));
        twineGeo.dispose();

        // Twin twine bow loops & tails on top-front crown
        const knotY = evalLoafArchY(L.wrapMidX) + rTwineY * 0.96;
        const knotZ = L.loafCenterZ + rTwineZ * 0.34;
        for (const [idx, sgn] of [-1, 1].entries()) {
            const loopPts = [
                [L.wrapMidX, knotY, knotZ],
                [L.wrapMidX + sgn * 0.018 * S, knotY + 0.016 * S, knotZ + 0.008 * S],
                [L.wrapMidX + sgn * 0.026 * S, knotY + 0.004 * S, knotZ + 0.014 * S],
                [L.wrapMidX, knotY, knotZ]
            ];
            const loopGeo = makeTaperedTube(loopPts, 0.0032 * S, 10, 6);
            animGroup.add(makeMesh(`twine_bow_loop_${idx + 1}`, loopGeo, matTwine));
            loopGeo.dispose();

            const tailPts = [
                [L.wrapMidX, knotY, knotZ],
                [L.wrapMidX + sgn * 0.014 * S, knotY - 0.006 * S, knotZ + 0.018 * S],
                [L.wrapMidX + sgn * 0.024 * S, knotY - 0.018 * S, knotZ + 0.026 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.003 * S, 0.0026 * S, 0.002 * S], 8, 6);
            animGroup.add(makeMesh(`twine_bow_tail_${idx + 1}`, tailGeo, matTwine));
            tailGeo.dispose();
        }

        // Wax bakery seal + warm night-glowing emblem core at knot
        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.016 * S, 0.005 * S], [0.012 * S, 0.007 * S], [0, 0.006 * S]
        ], 12));
        const sealMesh = makeMesh('bakery_wax_seal', sealGeo, matSeal);
        sealMesh.position.set(L.wrapMidX, knotY + 0.001 * S, knotZ + 0.003 * S);
        sealMesh.rotation.x = 0.38;
        animGroup.add(markNamedPart(sealMesh));
        sealGeo.dispose();

        const sealCoreGeo = makeLatheProfile([
            [0, 0.005 * S], [0.0075 * S, 0.005 * S], [0.0065 * S, 0.0085 * S], [0, 0.0085 * S]
        ], 10);
        const sealCoreMesh = makeMesh('bakery_seal_emblem_core', sealCoreGeo, matSealCore, false);
        sealCoreMesh.position.copy(sealMesh.position);
        sealCoreMesh.rotation.copy(sealMesh.rotation);
        animGroup.add(sealCoreMesh);
        sealCoreGeo.dispose();

        // 512px Parisian Boulangerie stamp decal on front face of paper sleeve
        const stampW = (L.wrapRightX - L.wrapLeftX) * 0.68;
        const stampH = L.rLoafY * 0.92;
        mountSurfaceDecal('boulangerie_stamp_decal', sleeveMesh, matBoulangerieDecal, [stampW, stampH], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, 0.003 * S]
        });
    }

    // Rustic Oak Serving Board, Freshly Cut Slices, Glossy Butter Pats, Rosemary & Butter Knife
    if (hasBoardAndSlices) {
        const boardGroup = makeGroup('serving_board_group');
        animGroup.add(boardGroup);

        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, 2.35));
        const boardMesh = makeMesh('oak_serving_board', boardGeo, matOak);
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        boardGroup.add(markNamedPart(boardMesh));
        boardGeo.dispose();

        // Sculpted paddle handle on -X side with brass hanging grommet
        const handlePts = [
            [0, -0.032 * S], [-L.handleLen * 0.85, -0.024 * S], [-L.handleLen, -0.012 * S],
            [-L.handleLen, 0.012 * S], [-L.handleLen * 0.85, 0.024 * S], [0, 0.032 * S]
        ];
        const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handlePts, L.boardH * 0.86, 0.004 * S, {
            axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2
        }));
        const handleMesh = makeMesh('oak_board_handle', handleGeo, matOak);
        handleMesh.position.set(-L.boardW * 0.5 + 0.012 * S, L.boardH * 0.5, 0);
        boardGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.007 * S, 0], [0.013 * S, 0], [0.013 * S, L.boardH * 0.96], [0.007 * S, L.boardH * 0.96], [0.007 * S, 0]
        ], 12));
        const grommetMesh = makeMesh('board_handle_grommet', grommetGeo, matBrass);
        grommetMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.62, L.boardH * 0.02, 0);
        boardGroup.add(grommetMesh);
        grommetGeo.dispose();

        // 2 freshly cut baguette slices in front-right zone with melted glossy butter pats
        const sliceOutline = breadProfile.map(([px, py]) => [px * L.rLoafZ * 0.88, py * L.rLoafY * 0.88]);
        const crumbOutline = breadProfile.map(([px, py]) => [px * L.rLoafZ * 0.74, py * L.rLoafY * 0.74]);
        const sliceThick = 0.018 * S;

        const sliceConfigs = [
            { x: 0.085 * S, y: L.boardH + sliceThick * 0.44, z: 0.066 * S, rot: [0.02, 0.24, 0.03] },
            { x: 0.172 * S, y: L.boardH + sliceThick * 0.56, z: 0.062 * S, rot: [0.03, -0.18, -0.22] }
        ];
        for (let i = 0; i < sliceConfigs.length; i++) {
            const sc = sliceConfigs[i];
            const sliceGroup = makeGroup(`baguette_slice_${i + 1}_group`);
            sliceGroup.position.set(sc.x, sc.y, sc.z);
            sliceGroup.rotation.set(sc.rot[0], sc.rot[1], sc.rot[2]);
            boardGroup.add(sliceGroup);

            const crustGeo = makeBeveledExtrude(sliceOutline, sliceThick, 0.003 * S, { axis: 'y', bevelSegments: 2 });
            sliceGroup.add(markNamedPart(makeMesh(`baguette_slice_crust_${i + 1}`, crustGeo, matCrust)));
            crustGeo.dispose();

            const innerGeo = makeBeveledExtrude(crumbOutline, sliceThick + 0.003 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 });
            sliceGroup.add(makeMesh(`baguette_slice_crumb_${i + 1}`, innerGeo, matCrumb));
            innerGeo.dispose();

            const patGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.022 * S, 0.0035 * S, 2, 2.5);
            const patMesh = makeMesh(`butter_pat_${i + 1}`, patGeo, matButter);
            patMesh.position.set((i === 0 ? -0.003 : 0.004) * S, sliceThick * 0.5 + 0.004 * S, 0);
            patMesh.rotation.y = (i === 0 ? 0.35 : -0.42);
            sliceGroup.add(markNamedPart(patMesh));
            patGeo.dispose();
        }

        // Fresh rosemary garnish sprig beside slices
        const stemPts = [
            [0.015 * S, L.boardH + 0.004 * S, 0.088 * S],
            [0.062 * S, L.boardH + 0.007 * S, 0.100 * S],
            [0.112 * S, L.boardH + 0.005 * S, 0.096 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.0026 * S, 0.0022 * S, 0.0015 * S], 8, 6);
        boardGroup.add(makeMesh('rosemary_stem', stemGeo, matWalnut));
        stemGeo.dispose();

        const leafGeo = makeSmoothBlob(0.008 * S, { wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 1.85, scaleY: 0.32, scaleZ: 0.52, seed: 113 });
        for (let i = 0; i < 4; i++) {
            const side = i % 2 === 0 ? 1 : -1;
            const leaf = makeMesh(`rosemary_leaf_${i + 1}`, leafGeo, matHerb, false);
            leaf.position.set((0.036 + i * 0.020) * S, L.boardH + 0.007 * S, (0.094 + side * 0.008) * S);
            leaf.rotation.set(0.15 * side, side * 0.55 + 0.2, 0.12);
            boardGroup.add(leaf);
        }
        leafGeo.dispose();

        // Artisan walnut-handled butter spreader knife in front-left zone (strictly inside board bounds)
        const knifeGroup = makeGroup('butter_knife_group');
        knifeGroup.position.set(-0.115 * S, L.boardH + 0.007 * S, 0.072 * S);
        knifeGroup.rotation.y = 0.06;
        boardGroup.add(knifeGroup);

        const kHandleGeo = makeRoundedBox(0.086 * S, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const kHandle = makeMesh('butter_knife_handle', kHandleGeo, matWalnut);
        kHandle.position.set(-0.048 * S, 0, 0);
        knifeGroup.add(markNamedPart(kHandle));
        kHandleGeo.dispose();

        const kBolsterGeo = makeRoundedBox(0.012 * S, 0.015 * S, 0.019 * S, 0.002 * S, 1, 2.2);
        const kBolster = makeMesh('butter_knife_bolster', kBolsterGeo, matBrass);
        kBolster.position.set(-0.002 * S, 0, 0);
        knifeGroup.add(kBolster);
        kBolsterGeo.dispose();

        const kBladePts = [
            [0, -0.007 * S], [0.068 * S, -0.010 * S], [0.090 * S, -0.006 * S],
            [0.095 * S, 0.003 * S], [0.078 * S, 0.009 * S], [0, 0.007 * S]
        ];
        const kBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kBladePts, 0.0035 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 }));
        const kBlade = makeMesh('butter_knife_blade', kBladeGeo, matSteel);
        kBlade.position.set(0.002 * S, -0.001 * S, 0);
        knifeGroup.add(markNamedPart(kBlade));
        kBladeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.pickupCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_baguette_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}