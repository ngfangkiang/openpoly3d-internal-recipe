// Asset: smoothie_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi layered fruit smoothie cup with PET dome lid, whipped cream swirl, kraft sleeve & eco-straw.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'smoothie_cup',
    name: 'Smoothie Cup',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_beverage'],
    sceneTags: ['smoothie', 'cup', 'drink', 'beverage', 'food', 'cafe', 'fruit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'berry_swirl', options: ['berry_swirl', 'mango_tango', 'matcha_cream', 'tropical_sky'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.84, min: 0.55, max: 0.94, step: 0.05 },
        hasWhippedTopping: { type: 'boolean', group: 'structure', default: true },
        hasKraftSleeve: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Berry Swirl Regular', values: { flavor: 'berry_swirl', accentColor: '', fillRatio: 0.84, hasWhippedTopping: true, hasKraftSleeve: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Mango Shot', values: { flavor: 'mango_tango', accentColor: '', fillRatio: 0.60, hasWhippedTopping: false, hasKraftSleeve: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Venti Matcha Supreme', values: { flavor: 'matcha_cream', accentColor: '', fillRatio: 0.92, hasWhippedTopping: true, hasKraftSleeve: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Neon Night Smoothie', values: { flavor: 'tropical_sky', accentColor: '#00E5FF', fillRatio: 0.86, hasWhippedTopping: true, hasKraftSleeve: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleeved Flat-Lid Refresher', values: { flavor: 'mango_tango', accentColor: '#FF9E2C', fillRatio: 0.78, hasWhippedTopping: false, hasKraftSleeve: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['boba_milk_tea_cup', 'iced_matcha_latte', 'tropical_fruit_parfait', 'glazed_berry_donut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeCurvedPatch, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['berry_swirl', 'mango_tango', 'matcha_cream', 'tropical_sky'], 'berry_swirl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.55, 0.94, 0.84);
    const hasWhippedTopping = options.hasWhippedTopping !== undefined ? Boolean(options.hasWhippedTopping) : true;
    const hasKraftSleeve = options.hasKraftSleeve !== undefined ? Boolean(options.hasKraftSleeve) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, fillRatio, hasWhippedTopping, hasKraftSleeve, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        berry_swirl: {
            smoothie: '#D9436B', swirl: '#FFDCE6', fruit: '#C92A49',
            straw: '#FF5C8A', glow: '#FF3B6B', badgeBg: '#FFF4F7', badgeInk: '#8C1D3F', label: 'BERRY BLEND'
        },
        mango_tango: {
            smoothie: '#F59B23', swirl: '#FFF0C2', fruit: '#E66A17',
            straw: '#FF9E2C', glow: '#FFB833', badgeBg: '#FFF9EC', badgeInk: '#99470A', label: 'MANGO TANGO'
        },
        matcha_cream: {
            smoothie: '#62A852', swirl: '#EBF5DC', fruit: '#3B7A3E',
            straw: '#48964A', glow: '#76FF7A', badgeBg: '#F4FAF0', badgeInk: '#265928', label: 'MATCHA SWIRL'
        },
        tropical_sky: {
            smoothie: '#2EA8D9', swirl: '#E0F7FF', fruit: '#FF7058',
            straw: '#00C8E6', glow: '#00E5FF', badgeBg: '#F0FAFF', badgeInk: '#0D5E80', label: 'SKY COOLER'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.berry_swirl;
    const accentHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.080 * S,
        rRim: 0.114 * S,
        cupH: 0.270 * S,
        domeH: 0.096 * S,
        flatLidH: 0.022 * S,
        rStraw: 0.0115 * S,
        strawTopY: (hasWhippedTopping ? 0.468 : 0.412) * S,
        sleeveY0: 0.068 * S,
        sleeveY1: 0.184 * S,
        liqBotY: 0.016 * S,
        liqTopY: (0.016 + (0.270 - 0.028) * fillRatio) * S,
        rBerry: 0.022 * S,
        rChunk: 0.014 * S,
        rDroplet: 0.0045 * S
    });

    const evalCupR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.cupH));
        return L.rBase + (L.rRim - L.rBase) * u;
    };

    const matGlass = makeMat('mat_cup_glass', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.09, metalness: 0.10,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, renderOrder: 10
    });
    const matSmoothie = makeMat('mat_smoothie_main', 'organic_skin', {
        color: pal.smoothie, roughness: 0.28, metalness: 0.02, aoMode: 'warm'
    });
    const matSwirl = makeMat('mat_smoothie_swirl', 'secondary_trim', {
        color: pal.swirl, roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matCream = makeMat('mat_whipped_cream', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.56, metalness: 0.0, aoMode: 'warm'
    });
    const matFruit = makeMat('mat_fruit_garnish', 'organic_skin', {
        color: pal.fruit, roughness: 0.16, metalness: 0.02, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_mint_leaf', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.72, metalness: 0.0, aoMode: 'warm'
    });
    const matKraft = makeMat('mat_kraft_sleeve', 'wood_natural', {
        color: '#B8895A', roughness: 0.86, metalness: 0.0,
        microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matStraw = makeMat('mat_eco_straw', 'primary_surface', {
        color: pal.straw, roughness: 0.34, metalness: 0.04
    });
    const matGlowAccent = makeMat('mat_straw_glow', 'emissive_core', {
        color: accentHex, roughness: 0.18, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.15,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matMetal = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });

    const matBrandDecal = makeCanvasDecal('mat_cup_brand_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.badgeInk;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.smoothie;
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.smoothie;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.07, w * 0.14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.ellipse(cx + w * 0.05, cy - h * 0.22, w * 0.075, h * 0.036, -0.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.badgeInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.105)}px sans-serif`;
        ctx.fillText(pal.label, cx, cy + h * 0.17, w * 0.68);
        ctx.font = `bold ${Math.round(w * 0.068)}px sans-serif`;
        ctx.fillText('FRESH · 100%', cx, cy + h * 0.29, w * 0.56);
    }, { size: 512, clipCircle: true, roughness: 0.62, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.berry_swirl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smoothie_main) matByName.mat_smoothie_main.color.set(p.smoothie);
        if (matByName.mat_smoothie_swirl) matByName.mat_smoothie_swirl.color.set(p.swirl);
        if (matByName.mat_fruit_garnish) matByName.mat_fruit_garnish.color.set(p.fruit);
        if (matByName.mat_eco_straw) matByName.mat_eco_straw.color.set(p.straw);
        if (matByName.mat_straw_glow) {
            matByName.mat_straw_glow.color.set(g);
            setDayEmissive(matByName.mat_straw_glow, g, 0.15);
            setNightEmissive(matByName.mat_straw_glow, g, 1.35);
        }
    });

    // 1. Primary Clear PET Cup Shell (Watertight Lathe)
    const cupShellGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.88, 0],
        [L.rBase, 0.012 * S],
        [evalCupR(L.cupH * 0.35), L.cupH * 0.35],
        [evalCupR(L.cupH * 0.72), L.cupH * 0.72],
        [L.rRim, L.cupH - 0.008 * S],
        [L.rRim + 0.007 * S, L.cupH],
        [L.rRim + 0.005 * S, L.cupH + 0.006 * S],
        [L.rRim - 0.006 * S, L.cupH + 0.006 * S],
        [L.rRim - 0.007 * S, L.cupH - 0.006 * S],
        [0, L.cupH - 0.006 * S]
    ], 24);
    const cupShellMesh = markNamedPart(makeMesh('cup_outer_shell', cupShellGeo, matGlass, false));
    animGroup.add(cupShellMesh);
    cupShellGeo.dispose();

    // 2. Opaque Glossy Inner Smoothie Core (Zero Z-sort flicker)
    const rLiqBot = L.rBase - 0.010 * S;
    const rLiqMid = evalCupR((L.liqBotY + L.liqTopY) * 0.5) - 0.009 * S;
    const rLiqTop = evalCupR(L.liqTopY) - 0.009 * S;
    const liqGeo = makeLatheProfile([
        [0, L.liqBotY],
        [rLiqBot * 0.88, L.liqBotY],
        [rLiqBot, L.liqBotY + 0.010 * S],
        [rLiqMid, (L.liqBotY + L.liqTopY) * 0.5],
        [rLiqTop, L.liqTopY - 0.006 * S],
        [rLiqTop * 0.92, L.liqTopY],
        [0, L.liqTopY - 0.003 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('smoothie_liquid_core', liqGeo, matSmoothie, false)));
    liqGeo.dispose();

    // 3. Helical Yogurt Swirl Ribbons Inside Cup (360-degree visual interest)
    const swirlEval = (y) => evalCupR(y) - 0.0085 * S;
    const swirlGeo1 = wrapRibbonOnSurface(swirlEval, L.liqBotY + 0.018 * S, L.liqTopY - 0.018 * S, {
        turns: 1.35, samples: 28, thickness: 0.0055 * S, width: 0.020 * S, embed: 0.002 * S, startDeg: 20, profile: 'strap'
    });
    animGroup.add(makeMesh('smoothie_swirl_band_1', swirlGeo1, matSwirl, false));
    swirlGeo1.dispose();

    const swirlGeo2 = wrapRibbonOnSurface(swirlEval, L.liqBotY + 0.026 * S, L.liqTopY - 0.022 * S, {
        turns: 1.15, samples: 24, thickness: 0.0045 * S, width: 0.014 * S, embed: 0.002 * S, startDeg: 200, profile: 'strap'
    });
    animGroup.add(makeMesh('smoothie_swirl_band_2', swirlGeo2, matSwirl, false));
    swirlGeo2.dispose();

    // 4. Suspended Fruit Chunks Visible Near Meniscus & Outer Liquid
    const chunkDefs = [
        [0.45, 0.78, 0.82, 1.0],
        [1.95, 0.86, 0.78, 0.90],
        [3.40, 0.72, 0.80, 0.95],
        [4.85, 0.88, 0.76, 0.85],
        [5.70, 0.60, 0.82, 0.88]
    ];
    chunkDefs.forEach(([ang, yFrac, rFrac, sc], idx) => {
        const cy = L.liqBotY + (L.liqTopY - L.liqBotY) * yFrac;
        const cr = (evalCupR(cy) - 0.014 * S) * rFrac;
        const cGeo = makeSmoothBlob(L.rChunk * sc, { wSeg: 8, hSeg: 6, amp: 0.18, scaleY: 0.78, seed: 31 + idx * 7 });
        const chunk = makeMesh(`smoothie_fruit_chunk_${idx + 1}`, cGeo, idx % 2 === 0 ? matFruit : matSwirl, false);
        chunk.position.set(Math.cos(ang) * cr, cy, Math.sin(ang) * cr);
        chunk.rotation.set((rand() - 0.5) * 0.5, ang, (rand() - 0.5) * 0.5);
        animGroup.add(chunk);
        cGeo.dispose();
    });

    // 5. Snap-Lock Rim Collar & Base Accent Ring
    const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRim - 0.004 * S, L.cupH - 0.006 * S],
        [L.rRim + 0.010 * S, L.cupH - 0.004 * S],
        [L.rRim + 0.011 * S, L.cupH + 0.012 * S],
        [L.rRim - 0.005 * S, L.cupH + 0.014 * S],
        [L.rRim - 0.006 * S, L.cupH + 0.004 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('cup_lid_collar', rimCollarGeo, matSwirl)));
    rimCollarGeo.dispose();

    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.84, 0.001 * S],
        [L.rBase + 0.003 * S, 0.003 * S],
        [L.rBase + 0.004 * S, 0.014 * S],
        [L.rBase - 0.002 * S, 0.016 * S]
    ], 20));
    animGroup.add(makeMesh('cup_base_foot_ring', baseRingGeo, matMetal));
    baseRingGeo.dispose();

    // 6. Structure Toggle A: Corrugated Kraft Grip Sleeve + Brand Decal vs Bare Condensation Droplets
    if (hasKraftSleeve) {
        const rSlvBot = evalCupR(L.sleeveY0) + 0.0045 * S;
        const rSlvTop = evalCupR(L.sleeveY1) + 0.0045 * S;
        const sleeveGeo = makeLatheProfile([
            [rSlvBot - 0.002 * S, L.sleeveY0],
            [rSlvBot + 0.0045 * S, L.sleeveY0 + 0.003 * S],
            [rSlvTop + 0.0045 * S, L.sleeveY1 - 0.003 * S],
            [rSlvTop - 0.002 * S, L.sleeveY1],
            [rSlvTop - 0.003 * S, L.sleeveY1 - 0.004 * S],
            [rSlvBot - 0.003 * S, L.sleeveY0 + 0.004 * S]
        ], 24);
        const sleeveMesh = markNamedPart(makeMesh('cup_kraft_sleeve', sleeveGeo, matKraft));
        animGroup.add(sleeveMesh);
        sleeveGeo.dispose();

        for (const [tag, ry] of [['bot', L.sleeveY0 + 0.010 * S], ['top', L.sleeveY1 - 0.010 * S]]) {
            const rr = evalCupR(ry) + 0.009 * S;
            const ribGeo = makeLatheProfile([
                [rr - 0.002 * S, ry - 0.004 * S],
                [rr + 0.0025 * S, ry],
                [rr - 0.002 * S, ry + 0.004 * S]
            ], 24);
            animGroup.add(makeMesh(`sleeve_trim_rib_${tag}`, ribGeo, matMetal));
            ribGeo.dispose();
        }

        const backSeamGeo = makeRoundedBox(0.012 * S, (L.sleeveY1 - L.sleeveY0) * 0.94, 0.006 * S, 0.002 * S, 1, 2.2);
        const backSeam = makeMesh('sleeve_back_seam', backSeamGeo, matKraft);
        const midSlvY = (L.sleeveY0 + L.sleeveY1) * 0.5;
        backSeam.position.set(0, midSlvY, -(evalCupR(midSlvY) + 0.0085 * S));
        backSeam.rotation.x = 0.125;
        animGroup.add(backSeam);
        backSeamGeo.dispose();

        const decalSize = 0.088 * S;
        mountSurfaceDecal('cup_brand_decal', sleeveMesh, matBrandDecal, [decalSize, decalSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    } else {
        const dropPositions = [
            [0.35, 0.34], [1.25, 0.56], [2.45, 0.42],
            [3.65, 0.64], [4.75, 0.38], [5.55, 0.52]
        ];
        dropPositions.forEach(([ang, yFrac], i) => {
            const dy = L.cupH * yFrac;
            const dr = evalCupR(dy) + 0.002 * S;
            const dGeo = makeSmoothBlob(L.rDroplet * (0.85 + (i % 3) * 0.18), { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 1.35, seed: 80 + i });
            const drop = makeMesh(`cup_condensation_drop_${i + 1}`, dGeo, matGlass, false);
            drop.position.set(Math.cos(ang) * dr, dy, Math.sin(ang) * dr);
            animGroup.add(drop);
            dGeo.dispose();
        });
    }

    // Back-3/4 Cafe Charm Tab on Rear Rim Collar
    const backCharmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.007 * S, 0.006 * S, 2, 2.5));
    const backCharm = makeMesh('cup_back_charm', backCharmGeo, matMetal);
    backCharm.position.set(0, L.cupH + 0.002 * S, -(L.rRim + 0.011 * S));
    animGroup.add(backCharm);
    backCharmGeo.dispose();

    // 7. Structure Toggle B: Domed Lid + Whipped Cream Swirl + Berry Garnish vs Flat Recessed Lid
    if (hasWhippedTopping) {
        const domeBaseY = L.cupH + 0.010 * S;
        const domeTopY = L.cupH + L.domeH;
        const rDomeBase = L.rRim + 0.002 * S;
        const domePts = [];
        for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const theta = t * (Math.PI * 0.47);
            const r = Math.max(L.rStraw * 1.45, rDomeBase * Math.cos(theta));
            const y = domeBaseY + (domeTopY - domeBaseY) * Math.sin(theta);
            domePts.push([r, y]);
        }
        domePts.push([L.rStraw * 1.45, domeTopY + 0.005 * S]);
        domePts.push([L.rStraw * 1.18, domeTopY + 0.005 * S]);
        const domeGeo = makeLatheProfile(domePts, 24);
        animGroup.add(markNamedPart(makeMesh('cup_dome_lid', domeGeo, matGlass, false)));
        domeGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStraw * 1.12, domeTopY - 0.002 * S],
            [L.rStraw * 1.62, domeTopY],
            [L.rStraw * 1.62, domeTopY + 0.009 * S],
            [L.rStraw * 1.12, domeTopY + 0.009 * S]
        ], 16));
        animGroup.add(makeMesh('lid_straw_grommet', grommetGeo, matMetal));
        grommetGeo.dispose();

        // Sculpted Soft-Serve Whipped Cream Spiral Inside Dome
        const creamStartY = Math.min(L.liqTopY - 0.004 * S, L.cupH + 0.002 * S);
        const creamEndY = L.cupH + L.domeH * 0.68;
        const creamPts = [];
        const creamRadii = [];
        const turns = 2.4;
        const steps = 32;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const ang = u * turns * Math.PI * 2;
            const rad = (L.rRim * 0.66) * (1 - u * 0.78);
            const cy = creamStartY + (creamEndY - creamStartY) * u;
            creamPts.push([Math.cos(ang) * rad, cy, Math.sin(ang) * rad]);
            creamRadii.push((0.025 - u * 0.011) * S);
        }
        const creamGeo = makeTaperedTube(creamPts, creamRadii, 36, 10, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('whipped_cream_swirl', creamGeo, matCream)));
        creamGeo.dispose();

        const creamBaseGeo = makeLatheProfile([
            [0, creamStartY - 0.006 * S],
            [L.rRim * 0.76, creamStartY - 0.004 * S],
            [L.rRim * 0.72, creamStartY + 0.016 * S],
            [0, creamStartY + 0.024 * S]
        ], 18);
        animGroup.add(makeMesh('whipped_cream_base', creamBaseGeo, matCream));
        creamBaseGeo.dispose();

        // Glossy Berry/Caramel Drizzle Ribbon Over Cream
        const drizzlePts = [];
        for (let i = 0; i <= 24; i++) {
            const u = i / 24;
            const ang = u * 2.1 * Math.PI * 2 + 0.9;
            const rad = (L.rRim * 0.70) * (1 - u * 0.72) + 0.006 * S;
            const dy = creamStartY + 0.008 * S + (creamEndY - creamStartY) * u * 0.92;
            drizzlePts.push([Math.cos(ang) * rad, dy, Math.sin(ang) * rad]);
        }
        const drizzleGeo = makeTaperedTube(drizzlePts, 0.0042 * S, 26, 6, { profile: 'round' });
        animGroup.add(makeMesh('topping_syrup_drizzle', drizzleGeo, matFruit));
        drizzleGeo.dispose();

        // Asymmetric Hero Berry Garnish + Mint Leaves on Cream Shoulder
        const berryGeo = makeLatheProfile([
            [0, -L.rBerry * 0.95],
            [L.rBerry * 0.78, -L.rBerry * 0.65],
            [L.rBerry, -L.rBerry * 0.05],
            [L.rBerry * 0.72, L.rBerry * 0.68],
            [L.rBerry * 0.28, L.rBerry * 1.15],
            [0, L.rBerry * 1.25]
        ], 14);
        const berryMesh = markNamedPart(makeMesh('garnish_hero_berry', berryGeo, matFruit));
        const berryPos = [0.036 * S, creamStartY + 0.044 * S, 0.032 * S];
        berryMesh.position.set(berryPos[0], berryPos[1], berryPos[2]);
        berryMesh.rotation.set(0.32, 0.45, -0.38);
        animGroup.add(berryMesh);
        berryGeo.dispose();

        const leafGeo = makeCurvedPatch(0.032 * S, 0.020 * S, 0.0035 * S, 0.28, 0.20, { segX: 6, segY: 4, oval: 0.95 });
        for (const [li, lx, ly, lz, rx, ry, rz] of [
            [1, -0.034, 0.042, 0.028, -0.45, -0.55, 0.25],
            [2, -0.016, 0.050, -0.036, -0.35, 2.55, -0.20]
        ]) {
            const leaf = makeMesh(`garnish_mint_leaf_${li}`, leafGeo, matLeaf);
            leaf.position.set(lx * S, creamStartY + ly * S, lz * S);
            leaf.rotation.set(rx, ry, rz);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const pearlGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [pi, px, py, pz] of [
            [1, 0.018, 0.058, -0.024],
            [2, -0.026, 0.036, -0.014],
            [3, 0.006, 0.032, 0.046]
        ]) {
            const pearl = makeMesh(`garnish_sugar_pearl_${pi}`, pearlGeo, matGlowAccent);
            pearl.position.set(px * S, creamStartY + py * S, pz * S);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
    } else {
        const lidY0 = L.cupH + 0.010 * S;
        const lidTopY = lidY0 + L.flatLidH;
        const flatLidGeo = makeLatheProfile([
            [0, lidTopY - 0.006 * S],
            [L.rRim * 0.84, lidTopY - 0.006 * S],
            [L.rRim * 0.88, lidTopY],
            [L.rRim + 0.006 * S, lidTopY],
            [L.rRim + 0.008 * S, lidY0],
            [L.rRim - 0.004 * S, lidY0],
            [0, lidY0]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('cup_flat_lid', flatLidGeo, matGlass, false)));
        flatLidGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStraw * 1.12, lidTopY - 0.006 * S],
            [L.rStraw * 1.65, lidTopY - 0.004 * S],
            [L.rStraw * 1.65, lidTopY + 0.006 * S],
            [L.rStraw * 1.12, lidTopY + 0.006 * S]
        ], 16));
        animGroup.add(makeMesh('lid_straw_grommet', grommetGeo, matMetal));
        grommetGeo.dispose();

        const wheelGeo = makeLatheProfile([
            [0, -0.004 * S], [0.036 * S, -0.004 * S], [0.038 * S, 0], [0.036 * S, 0.004 * S], [0, 0.004 * S]
        ], 16);
        const fruitWheel = markNamedPart(makeMesh('garnish_fruit_wheel', wheelGeo, matFruit));
        fruitWheel.position.set(0.042 * S, L.liqTopY - 0.002 * S, 0.022 * S);
        fruitWheel.rotation.set(0.18, 0.3, -0.22);
        animGroup.add(fruitWheel);
        wheelGeo.dispose();

        const leafGeo = makeCurvedPatch(0.028 * S, 0.018 * S, 0.003 * S, 0.25, 0.18, { segX: 6, segY: 4, oval: 0.95 });
        const leaf = makeMesh('garnish_mint_leaf_1', leafGeo, matLeaf);
        leaf.position.set(-0.036 * S, L.liqTopY + 0.002 * S, 0.024 * S);
        leaf.rotation.set(-0.25, 0.4, 0.15);
        animGroup.add(leaf);
        leafGeo.dispose();
    }

    // 8. Articulated Eco-Straw Assembly (Zeroed straw_pivot + Tilted straw_offset)
    const strawPivotY = hasWhippedTopping ? (L.cupH + L.domeH) : (L.cupH + L.flatLidH + 0.004 * S);
    const strawPivot = mountPivotAtLocal('straw_pivot', animGroup, [0, strawPivotY, 0], {
        role: 'secondary_prop', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] }
    });
    const strawOffset = makeOffsetGroup(strawPivot, 'straw_offset', { rot: [0.05, 0, -0.11], pos: [0, 0, 0] });

    const strawBotLocal = -(strawPivotY - 0.032 * S);
    const strawTopLocal = L.strawTopY - strawPivotY;
    const bendY = strawTopLocal * 0.56;
    const strawPts = [
        [0, strawBotLocal, 0],
        [0, 0, 0],
        [0, bendY, 0],
        [0.010 * S, strawTopLocal * 0.82, 0.004 * S],
        [0.024 * S, strawTopLocal, 0.008 * S]
    ];
    const strawGeo = makeTaperedTube(strawPts, L.rStraw, 20, 12, { profile: 'round' });
    strawOffset.add(markNamedPart(makeMesh('smoothie_eco_straw', strawGeo, matStraw)));
    strawGeo.dispose();

    for (const [ri, ry] of [[1, bendY * 0.58], [2, bendY * 0.88]]) {
        const ringGeo = makeLatheProfile([
            [L.rStraw * 0.96, ry - 0.005 * S],
            [L.rStraw * 1.18, ry - 0.003 * S],
            [L.rStraw * 1.18, ry + 0.003 * S],
            [L.rStraw * 0.96, ry + 0.005 * S]
        ], 14);
        strawOffset.add(makeMesh(`straw_glow_ring_${ri}`, ringGeo, matGlowAccent));
        ringGeo.dispose();
    }

    const charmGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.72, seed: 55 });
    const strawCharm = makeMesh('straw_fruit_charm', charmGeo, matFruit);
    strawCharm.position.set(L.rStraw * 1.35, bendY * 0.73, 0.004 * S);
    strawCharm.rotation.set(0.2, 0.3, -0.35);
    strawOffset.add(strawCharm);
    charmGeo.dispose();

    // 9. Standard Pickup Socket & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.cupH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_smoothie_cup_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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