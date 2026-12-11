// Asset: macaron | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi French macaron with ruffled pied rings, piped buttercream filling, glossy glaze drizzle, berry garnish & gilded saucer.

export const meta = {
    id: 'macaron',
    name: 'French Macaron',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['macaron', 'pastry', 'dessert', 'food', 'bakery', 'sweet', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'raspberry_rose', options: ['raspberry_rose', 'pistachio_matcha', 'lavender_berry', 'salted_caramel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillingThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.4, step: 0.1 },
        stackCount: { type: 'select', group: 'structure', default: 'single', options: ['single', 'duo'] },
        hasGarnishAndDoily: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Raspberry Rose Macaron', values: { flavor: 'raspberry_rose', accentColor: '', fillingThickness: 1.0, stackCount: 'single', hasGarnishAndDoily: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Bare Macaron', values: { flavor: 'pistachio_matcha', accentColor: '', fillingThickness: 0.75, stackCount: 'single', hasGarnishAndDoily: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Patisserie Duo Platter', values: { flavor: 'salted_caramel', accentColor: '', fillingThickness: 1.35, stackCount: 'duo', hasGarnishAndDoily: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Twilight Berry Macaron', values: { flavor: 'lavender_berry', accentColor: '#FF9E2C', fillingThickness: 1.1, stackCount: 'single', hasGarnishAndDoily: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Double-Stack Bare Duo', values: { flavor: 'pistachio_matcha', accentColor: '#FF6B9D', fillingThickness: 1.2, stackCount: 'duo', hasGarnishAndDoily: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['glazed_donut', 'berry_cupcake', 'croissant_pastry', 'matcha_parfait'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['raspberry_rose', 'pistachio_matcha', 'lavender_berry', 'salted_caramel'], 'raspberry_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillingThickness = clamp(options.fillingThickness, 0.7, 1.4, 1.0);
    const stackCount = pick(options.stackCount, ['single', 'duo'], 'single');
    const hasGarnishAndDoily = options.hasGarnishAndDoily !== undefined ? Boolean(options.hasGarnishAndDoily) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, fillingThickness, stackCount, hasGarnishAndDoily, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        raspberry_rose: {
            shell: '#F28CA8', shellAlt: '#F8C4D4', pied: '#E27494',
            filling: '#FFF3E4', glaze: '#8E1D3B', berry: '#C92A4C',
            pearl: '#FFE4A8', saucer: '#FAF5EE', doily: '#FFFDF8'
        },
        pistachio_matcha: {
            shell: '#9DC47E', shellAlt: '#C9DFB0', pied: '#83AA65',
            filling: '#FFF7E6', glaze: '#4B3222', berry: '#B8324F',
            pearl: '#FFF0C2', saucer: '#F8F6F0', doily: '#FFFDF9'
        },
        lavender_berry: {
            shell: '#B39DDB', shellAlt: '#D8C7F0', pied: '#957EC4',
            filling: '#FDF2F8', glaze: '#5A327A', berry: '#4B3A8C',
            pearl: '#E6D6FF', saucer: '#F5F4FA', doily: '#FFFFFF'
        },
        salted_caramel: {
            shell: '#DFA263', shellAlt: '#F0C794', pied: '#C58647',
            filling: '#FFF1D6', glaze: '#7A3E14', berry: '#C44536',
            pearl: '#FFE09E', saucer: '#F7F1E8', doily: '#FFFBF2'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.raspberry_rose;
    const glazeHex = resolveHex(accentColor, pal.glaze);
    const pearlGlowHex = resolveHex(accentColor, '#FFBE55');

    const L = strictLayout({
        S,
        rShell: 0.185 * S,
        shellH: 0.068 * S,
        piedH: 0.022 * S,
        fillH: 0.056 * S * fillingThickness,
        rSaucer: 0.255 * S,
        saucerRimY: 0.044 * S,
        saucerFloorY: 0.018 * S,
        rDoily: 0.215 * S,
        doilyBotY: 0.022 * S,
        doilyTopY: 0.026 * S,
        duoScale: 0.84,
        isDuo: stackCount === 'duo',
        hasGarnish: hasGarnishAndDoily
    });

    const unitH = 2 * L.shellH + 2 * L.piedH + L.fillH;
    const baseY = L.hasGarnish ? L.doilyTopY - 0.002 * S : 0;
    const topUnitTotalH = L.isDuo ? unitH + unitH * L.duoScale - 0.006 * S : unitH;

    const matShell = makeMat('mat_macaron_shell', 'organic_skin', {
        color: pal.shell, roughness: 0.44, metalness: 0.03,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matShellAlt = makeMat('mat_macaron_shell_alt', 'organic_skin', {
        color: pal.shellAlt, roughness: 0.44, metalness: 0.03,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matPied = makeMat('mat_macaron_pied', 'organic_skin', {
        color: pal.pied, roughness: 0.78, metalness: 0.0,
        aoMode: 'warm', microKind: 'cork', normalScale: 0.45
    });
    const matFilling = makeMat('mat_macaron_filling', 'secondary_trim', {
        color: pal.filling, roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_glaze_drizzle', 'secondary_trim', {
        color: glazeHex, roughness: 0.12, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.12
    });
    const matBerry = makeMat('mat_berry_fruit', 'organic_skin', {
        color: pal.berry, roughness: 0.18, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.18
    });
    const matMint = makeMat('mat_mint_leaf', 'organic_skin', {
        color: '#3B8C5A', roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matGold = makeMat('mat_gold_accent', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSaucer = makeMat('mat_saucer_ceramic', 'primary_surface', {
        color: pal.saucer, roughness: 0.16, metalness: 0.04, clearcoat: 0.70, clearcoatRoughness: 0.14
    });
    const matDoily = makeMat('mat_doily_paper', 'cloth_accent', {
        color: pal.doily, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.25
    });
    const matPearl = makeMat('mat_sugar_pearl', 'emissive_core', {
        color: pal.pearl, roughness: 0.14, metalness: 0.12,
        emissive: pearlGlowHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: pearlGlowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: pearlGlowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matDoilyDecal = makeCanvasDecal('decal_lace_doily', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.48;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#DFD5C7';
        ctx.fillStyle = '#F3ECE2';
        ctx.lineWidth = Math.max(2, w * 0.010);
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        const petals = 24;
        for (let i = 0; i < petals; i++) {
            const a = (i / petals) * Math.PI * 2;
            const px = cx + Math.cos(a) * rOuter * 0.82;
            const py = cy + Math.sin(a) * rOuter * 0.82;
            ctx.beginPath();
            ctx.arc(px, py, rOuter * 0.055, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            const dx = cx + Math.cos(a + Math.PI / petals) * rOuter * 0.93;
            const dy = cy + Math.sin(a + Math.PI / petals) * rOuter * 0.93;
            ctx.beginPath();
            ctx.arc(dx, dy, rOuter * 0.025, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.86, metalness: 0.0, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.raspberry_rose;
        const gHex = rHex(applied.accentColor, p.glaze);
        const pGlow = rHex(applied.accentColor, '#FFBE55');
        if (matByName.mat_macaron_shell) matByName.mat_macaron_shell.color.set(p.shell);
        if (matByName.mat_macaron_shell_alt) matByName.mat_macaron_shell_alt.color.set(p.shellAlt);
        if (matByName.mat_macaron_pied) matByName.mat_macaron_pied.color.set(p.pied);
        if (matByName.mat_macaron_filling) matByName.mat_macaron_filling.color.set(p.filling);
        if (matByName.mat_glaze_drizzle) matByName.mat_glaze_drizzle.color.set(gHex);
        if (matByName.mat_berry_fruit) matByName.mat_berry_fruit.color.set(p.berry);
        if (matByName.mat_saucer_ceramic) matByName.mat_saucer_ceramic.color.set(p.saucer);
        if (matByName.mat_doily_paper) matByName.mat_doily_paper.color.set(p.doily);
        if (matByName.mat_sugar_pearl) {
            matByName.mat_sugar_pearl.color.set(p.pearl);
            setDayEmissive(matByName.mat_sugar_pearl, pGlow, 0.08);
            setNightEmissive(matByName.mat_sugar_pearl, pGlow, 1.15);
        }
    });

    if (L.hasGarnish) {
        const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSaucer * 0.56, 0],
            [L.rSaucer * 0.62, 0.006 * S],
            [L.rSaucer * 0.84, 0.022 * S],
            [L.rSaucer, L.saucerRimY - 0.004 * S],
            [L.rSaucer * 0.99, L.saucerRimY],
            [L.rSaucer * 0.93, L.saucerRimY],
            [L.rSaucer * 0.78, L.saucerFloorY + 0.004 * S],
            [L.rSaucer * 0.52, L.saucerFloorY],
            [0, L.saucerFloorY]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('macaron_saucer', saucerGeo, matSaucer)));
        saucerGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rSaucer * 0.94, L.saucerRimY - 0.002 * S],
            [L.rSaucer * 1.006, L.saucerRimY - 0.002 * S],
            [L.rSaucer * 1.006, L.saucerRimY + 0.005 * S],
            [L.rSaucer * 0.94, L.saucerRimY + 0.005 * S]
        ], 24));
        animGroup.add(makeMesh('macaron_saucer_rim', rimGeo, matGold));
        rimGeo.dispose();

        const doilyGeo = makeLatheProfile([
            [0, L.doilyBotY],
            [L.rDoily * 0.96, L.doilyBotY],
            [L.rDoily, L.doilyTopY - 0.001 * S],
            [L.rDoily * 0.96, L.doilyTopY],
            [0, L.doilyTopY]
        ], 24);
        const doilyMesh = markNamedPart(makeMesh('macaron_doily', doilyGeo, matDoily));
        animGroup.add(doilyMesh);
        doilyGeo.dispose();

        mountSurfaceDecal('macaron_doily_lace', doilyMesh, matDoilyDecal, [L.rDoily * 1.78, L.rDoily * 1.78], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    const buildMacaronUnit = (prefix, uScale, shellMat, seedOffset) => {
        const grp = makeGroup(`${prefix}_group`);
        const rS = L.rShell * uScale;
        const sH = L.shellH * uScale;
        const pH = L.piedH * uScale;
        const fH = L.fillH * uScale;

        const botShellGeo = makeLatheProfile([
            [0, 0],
            [rS * 0.58, 0],
            [rS * 0.80, sH * 0.16],
            [rS * 0.94, sH * 0.46],
            [rS * 0.98, sH * 0.76],
            [rS * 0.93, sH],
            [0, sH]
        ], 20);
        grp.add(markNamedPart(makeMesh(`${prefix}_shell_bot`, botShellGeo, shellMat)));
        botShellGeo.dispose();

        const botPiedBaseY = sH - 0.006 * S * uScale;
        const botPiedTopY = sH + pH;
        const botPiedGeo = makeLatheProfile([
            [0, botPiedBaseY],
            [rS * 0.93, botPiedBaseY],
            [rS * 0.985, botPiedBaseY + pH * 0.52],
            [rS * 0.965, botPiedTopY],
            [0, botPiedTopY]
        ], 20);
        grp.add(makeMesh(`${prefix}_pied_bot_ring`, botPiedGeo, matPied));
        botPiedGeo.dispose();

        const puffCount = 8;
        const puffGeo = makeSmoothBlob(0.022 * S * uScale, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.1, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.0, seed: 17 + seedOffset });
        for (let i = 0; i < puffCount; i++) {
            const ang = (i / puffCount) * Math.PI * 2 + (rand() - 0.5) * 0.12;
            const rPuff = rS * (0.945 + (rand() - 0.5) * 0.025);
            const puff = makeMesh(`${prefix}_pied_bot_puff_${i + 1}`, puffGeo, matPied);
            puff.position.set(Math.cos(ang) * rPuff, botPiedBaseY + pH * 0.58, Math.sin(ang) * rPuff);
            puff.rotation.set((rand() - 0.5) * 0.12, -ang, (rand() - 0.5) * 0.10);
            grp.add(puff);
        }
        puffGeo.dispose();

        const fillBotY = botPiedTopY - 0.008 * S * uScale;
        const fillTopY = botPiedTopY + fH + 0.008 * S * uScale;
        const fillMidY = (fillBotY + fillTopY) * 0.5;
        const fillGeo = makeLatheProfile([
            [0, fillBotY],
            [rS * 0.88, fillBotY],
            [rS * 0.96, fillBotY + (fillTopY - fillBotY) * 0.28],
            [rS * 0.98, fillMidY],
            [rS * 0.96, fillBotY + (fillTopY - fillBotY) * 0.72],
            [rS * 0.88, fillTopY],
            [0, fillTopY]
        ], 20);
        grp.add(markNamedPart(makeMesh(`${prefix}_filling_core`, fillGeo, matFilling)));
        fillGeo.dispose();

        const pipeCount = 7;
        const pipeGeo = makeSmoothBlob(0.032 * S * uScale, {
            wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.4,
            scaleX: 1.25, scaleY: 0.62 * fillingThickness, scaleZ: 1.15, seed: 41 + seedOffset
        });
        for (let i = 0; i < pipeCount; i++) {
            const ang = ((i + 0.35) / pipeCount) * Math.PI * 2;
            const rPipe = rS * 0.895;
            const pipe = makeMesh(`${prefix}_filling_piping_${i + 1}`, pipeGeo, matFilling);
            pipe.position.set(Math.cos(ang) * rPipe, fillMidY, Math.sin(ang) * rPipe);
            pipe.rotation.set((rand() - 0.5) * 0.08, -ang + 0.2, (rand() - 0.5) * 0.08);
            grp.add(pipe);
        }
        pipeGeo.dispose();

        const topPiedBotY = botPiedTopY + fH;
        const topPiedTopY = topPiedBotY + pH + 0.006 * S * uScale;
        const topPiedGeo = makeLatheProfile([
            [0, topPiedBotY],
            [rS * 0.965, topPiedBotY],
            [rS * 0.985, topPiedBotY + pH * 0.48],
            [rS * 0.93, topPiedTopY],
            [0, topPiedTopY]
        ], 20);
        grp.add(makeMesh(`${prefix}_pied_top_ring`, topPiedGeo, matPied));
        topPiedGeo.dispose();

        const topPuffGeo = makeSmoothBlob(0.022 * S * uScale, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.3, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.0, seed: 73 + seedOffset });
        for (let i = 0; i < puffCount; i++) {
            const ang = ((i + 0.5) / puffCount) * Math.PI * 2 + (rand() - 0.5) * 0.12;
            const rPuff = rS * (0.945 + (rand() - 0.5) * 0.025);
            const puff = makeMesh(`${prefix}_pied_top_puff_${i + 1}`, topPuffGeo, matPied);
            puff.position.set(Math.cos(ang) * rPuff, topPiedBotY + pH * 0.48, Math.sin(ang) * rPuff);
            puff.rotation.set((rand() - 0.5) * 0.12, -ang, (rand() - 0.5) * 0.10);
            grp.add(puff);
        }
        topPuffGeo.dispose();

        const topShellBaseY = topPiedBotY + pH;
        const topShellGeo = makeLatheProfile([
            [0, topShellBaseY],
            [rS * 0.93, topShellBaseY],
            [rS * 0.98, topShellBaseY + sH * 0.24],
            [rS * 0.92, topShellBaseY + sH * 0.56],
            [rS * 0.74, topShellBaseY + sH * 0.84],
            [rS * 0.42, topShellBaseY + sH * 0.97],
            [0, topShellBaseY + sH]
        ], 20);
        grp.add(markNamedPart(makeMesh(`${prefix}_shell_top`, topShellGeo, shellMat)));
        topShellGeo.dispose();

        const evalDomeY = (rFrac) => {
            const clamped = Math.max(0, Math.min(0.95, rFrac));
            return topShellBaseY + sH * Math.sqrt(Math.max(0.04, 1 - clamped * clamped * 0.86));
        };

        return { group: grp, rS, sH, topY: topShellBaseY + sH, evalDomeY };
    };

    const primaryUnit = buildMacaronUnit('macaron_base', 1.0, matShell, 0);
    primaryUnit.group.position.set(0, baseY, 0);
    animGroup.add(primaryUnit.group);

    let crownUnit = primaryUnit;
    if (L.isDuo) {
        const cushionGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.2, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.20, seed: 91 });
        const cushionMesh = makeMesh('macaron_duo_cushion', cushionGeo, matFilling);
        cushionMesh.position.set(0.014 * S, baseY + unitH - 0.004 * S, -0.010 * S);
        animGroup.add(cushionMesh);
        cushionGeo.dispose();

        const topUnit = buildMacaronUnit('macaron_top', L.duoScale, matShellAlt, 100);
        topUnit.group.position.set(0.016 * S, baseY + unitH - 0.005 * S, -0.012 * S);
        topUnit.group.rotation.set(0.07, 0.48, -0.08);
        animGroup.add(topUnit.group);
        crownUnit = topUnit;
    }

    if (L.hasGarnish) {
        const gHost = crownUnit.group;
        const rC = crownUnit.rS;
        const uK = L.isDuo ? L.duoScale : 1.0;

        for (let dIdx = 0; dIdx < 4; dIdx++) {
            const zFrac = -0.48 + dIdx * 0.30;
            const halfSpan = Math.sqrt(Math.max(0.06, 0.72 * 0.72 - zFrac * zFrac));
            const pts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const xFrac = -halfSpan + t * halfSpan * 2;
                const zWobble = zFrac + Math.sin(t * Math.PI * 2 + dIdx) * 0.06;
                const rFrac = Math.hypot(xFrac, zWobble);
                const yVal = crownUnit.evalDomeY(rFrac) + 0.002 * S * uK;
                pts.push([xFrac * rC, yVal, zWobble * rC]);
            }
            const dGeo = makeTaperedTube(pts, [0.004 * S * uK, 0.0085 * S * uK, 0.004 * S * uK], 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
            gHost.add(makeMesh(`macaron_glaze_drizzle_${dIdx + 1}`, dGeo, matGlaze));
            dGeo.dispose();
        }

        const berryX = 0.032 * S * uK;
        const berryZ = 0.022 * S * uK;
        const berryBaseY = crownUnit.evalDomeY(Math.hypot(berryX, berryZ) / rC) - 0.006 * S * uK;

        const berryCoreGeo = makeSmoothBlob(0.036 * S * uK, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.5, scaleX: 1.05, scaleY: 0.96, scaleZ: 1.02, seed: 205 });
        const berryCore = markNamedPart(makeMesh('macaron_crown_berry', berryCoreGeo, matBerry));
        berryCore.position.set(berryX, berryBaseY + 0.028 * S * uK, berryZ);
        berryCore.rotation.set(0.18, 0.4, -0.22);
        gHost.add(berryCore);
        berryCoreGeo.dispose();

        const drupGeo = new THREE.SphereGeometry(0.0125 * S * uK, 8, 6);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const drup = makeMesh(`macaron_berry_drupelet_${i + 1}`, drupGeo, matBerry);
            drup.position.set(
                berryX + Math.cos(a) * 0.024 * S * uK,
                berryBaseY + (0.022 + (i % 2) * 0.012) * S * uK,
                berryZ + Math.sin(a) * 0.024 * S * uK
            );
            gHost.add(drup);
        }
        drupGeo.dispose();

        const leafGeo = makeCurvedPatch(0.056 * S * uK, 0.034 * S * uK, 0.0045 * S * uK, 0.014 * S * uK, 0.008 * S * uK, { segX: 6, segY: 4, oval: 0.85 });
        for (const [li, lx, lz, ry, rz] of [
            [1, -0.022, 0.020, 0.55, 0.28],
            [2, 0.018, -0.024, -1.95, -0.22]
        ]) {
            const leaf = makeMesh(`macaron_mint_leaf_${li}`, leafGeo, matMint);
            leaf.position.set(berryX + lx * S * uK, berryBaseY + 0.012 * S * uK, berryZ + lz * S * uK);
            leaf.rotation.set(-Math.PI * 0.42, ry, rz);
            gHost.add(leaf);
        }
        leafGeo.dispose();

        const goldLeafGeo = makeCurvedPatch(0.034 * S * uK, 0.026 * S * uK, 0.0025 * S * uK, 0.012 * S * uK, -0.006 * S * uK, { segX: 5, segY: 4, oval: 0.45 });
        const goldLeaf = markNamedPart(makeMesh('macaron_gold_leaf', goldLeafGeo, matGold));
        const glX = -0.038 * S * uK, glZ = 0.032 * S * uK;
        goldLeaf.position.set(glX, crownUnit.evalDomeY(Math.hypot(glX, glZ) / rC) + 0.006 * S * uK, glZ);
        goldLeaf.rotation.set(-0.65, 0.72, 0.35);
        gHost.add(goldLeaf);
        goldLeafGeo.dispose();

        const pearlGeo = new THREE.SphereGeometry(0.0085 * S * uK, 8, 6);
        for (const [pi, px, pz] of [
            [1, -0.068, -0.022],
            [2, -0.028, -0.065],
            [3, 0.072, -0.035],
            [4, -0.055, 0.058],
            [5, 0.045, 0.068]
        ]) {
            const wx = px * S * uK, wz = pz * S * uK;
            const wy = crownUnit.evalDomeY(Math.hypot(wx, wz) / rC) + 0.005 * S * uK;
            const pearl = makeMesh(`macaron_sugar_pearl_${pi}`, pearlGeo, matPearl);
            pearl.position.set(wx, wy, wz);
            gHost.add(pearl);
        }
        pearlGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, baseY + topUnitTotalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_macaron_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}