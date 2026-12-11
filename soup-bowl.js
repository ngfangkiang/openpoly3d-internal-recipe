// Asset: soup_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi artisan ceramic soup bowl with glossy savory broth, layered garnish,
// optional wooden trivet, resting beechwood spoon, and stylized rising steam wisps.

export const meta = {
    id: 'soup_bowl',
    name: 'Artisan Ceramic Soup Bowl',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['soup', 'bowl', 'food', 'meal', 'culinary', 'ceramic', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        soupType: { type: 'select', group: 'style', default: 'pumpkin_creamy', options: ['pumpkin_creamy', 'tomato_basil', 'miso_ramen', 'mushroom_truffle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.50, max: 0.90, step: 0.05 },
        bowlHeight: { type: 'number', group: 'proportion', default: 0.165, min: 0.125, max: 0.215, step: 0.01 },
        hasSpoonAndGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Pumpkin Bisque',
            values: { soupType: 'pumpkin_creamy', accentColor: '', fillRatio: 0.76, bowlHeight: 0.165, hasSpoonAndGarnish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Simple Tomato Cup',
            values: { soupType: 'tomato_basil', accentColor: '', fillRatio: 0.55, bowlHeight: 0.130, hasSpoonAndGarnish: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Miso Ramen Bowl',
            values: { soupType: 'miso_ramen', accentColor: '', fillRatio: 0.88, bowlHeight: 0.210, hasSpoonAndGarnish: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Steaming Midnight Broth',
            values: { soupType: 'pumpkin_creamy', accentColor: '#FF9E2C', fillRatio: 0.80, bowlHeight: 0.175, hasSpoonAndGarnish: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Truffle Cream Minimal',
            values: { soupType: 'mushroom_truffle', accentColor: '#3B8C5A', fillRatio: 0.68, bowlHeight: 0.150, hasSpoonAndGarnish: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['wooden_soup_ladle', 'rustic_bread_loaf', 'steaming_ramen_bowl', 'glazed_tea_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const soupType = pick(options.soupType, ['pumpkin_creamy', 'tomato_basil', 'miso_ramen', 'mushroom_truffle'], 'pumpkin_creamy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.50, 0.90, 0.76);
    const bowlHeight = clamp(options.bowlHeight, 0.125, 0.215, 0.165);
    const hasSpoonAndGarnish = options.hasSpoonAndGarnish !== undefined ? Boolean(options.hasSpoonAndGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.30, 1.0);

    setAppliedOptions({ soupType, accentColor, fillRatio, bowlHeight, hasSpoonAndGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        pumpkin_creamy: {
            ceramic: '#2F5D62', inner: '#FFF6E5', rim: '#D4A24C', broth: '#E68A2E',
            brothGlow: '#FF9E2C', swirl: '#FFF6E5', crouton: '#C2823A', herb: '#4E9A47',
            yolk: '#FF9A1F', wood: '#8D5B34', spoon: '#B88454', steam: '#FFF8EC'
        },
        tomato_basil: {
            ceramic: '#EFE6D5', inner: '#FFFDF8', rim: '#C94A38', broth: '#C93B2B',
            brothGlow: '#FF5E3A', swirl: '#FFF5E1', crouton: '#C78A42', herb: '#3B8C4A',
            yolk: '#FFB02E', wood: '#7C4D2B', spoon: '#B27E4D', steam: '#FFF6F0'
        },
        miso_ramen: {
            ceramic: '#2B323D', inner: '#C93B3B', rim: '#D4A24C', broth: '#B56B2A',
            brothGlow: '#FF9E2C', swirl: '#E8C58E', crouton: '#D9B682', herb: '#56A846',
            yolk: '#FF8C1A', wood: '#6E4726', spoon: '#A97446', steam: '#FFF9EE'
        },
        mushroom_truffle: {
            ceramic: '#4B5563', inner: '#F5EFE6', rim: '#B89B6A', broth: '#A8947A',
            brothGlow: '#FFD080', swirl: '#FFF8EE', crouton: '#8C6239', herb: '#467D42',
            yolk: '#E8A838', wood: '#634125', spoon: '#9C6B3F', steam: '#F8F5F0'
        }
    };
    const pal = PALETTES[soupType] || PALETTES.pumpkin_creamy;
    const ceramicHex = resolveHex(accentColor, pal.ceramic);
    const glowHex = resolveHex(accentColor, pal.brothGlow);

    const trivetH = hasSpoonAndGarnish ? 0.022 * S : 0;
    const bowlH = bowlHeight * S;
    const wallT = 0.016 * S;
    const footH = 0.020 * S;
    const innerFloorY = trivetH + footH + 0.014 * S;
    const bowlTopY = trivetH + bowlH;
    const brothY = innerFloorY + (bowlTopY - innerFloorY - 0.022 * S) * fillRatio;

    const L = strictLayout({
        S,
        trivetH,
        rCoaster: 0.168 * S,
        bowlH,
        wallT,
        footH,
        rFoot: 0.092 * S,
        rBelly: 0.168 * S,
        rRim: 0.180 * S,
        innerFloorY,
        bowlTopY,
        brothY,
        rCrouton: 0.018 * S,
        rScallion: 0.014 * S
    });

    const evalOuterR = (yLocal) => {
        const u = Math.max(0, Math.min(1, (yLocal - L.footH) / Math.max(0.01, L.bowlH - L.footH)));
        return L.rFoot + (L.rRim - L.rFoot) * Math.pow(Math.sin(u * Math.PI * 0.5), 0.72) + Math.sin(u * Math.PI) * 0.014 * S;
    };
    const evalInnerR = (yWorld) => Math.max(0.02 * S, evalOuterR(yWorld - L.trivetH) - L.wallT);

    const matCeramic = makeMat('mat_bowl_ceramic', 'primary_surface', {
        color: ceramicHex, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.28, clearcoatRoughness: 0.26, aoMode: 'warm'
    });
    const matCeramicInner = makeMat('mat_bowl_inner', 'secondary_trim', {
        color: pal.inner, roughness: 0.30, metalness: 0.02, aoMode: 'warm'
    });
    const matRimTrim = makeMat('mat_bowl_rim_trim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBroth = makeMat('mat_soup_broth', 'organic_skin', {
        color: pal.broth, roughness: 0.12, metalness: 0.05,
        clearcoat: 0.65, clearcoatRoughness: 0.10, aoMode: 'warm',
        emissive: pal.brothGlow, emissiveIntensity: nightMode ? 0.38 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });
    const matSwirl = makeMat('mat_soup_swirl', 'organic_skin', {
        color: pal.swirl, roughness: 0.18, metalness: 0.02, aoMode: 'warm'
    });
    const matCrouton = makeMat('mat_soup_crouton', 'organic_skin', {
        color: pal.crouton, roughness: 0.80, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matHerb = makeMat('mat_soup_herb', 'cloth_accent', {
        color: pal.herb, roughness: 0.48, metalness: 0.0, aoMode: 'warm'
    });
    const matYolk = makeMat('mat_soup_yolk', 'emissive_core', {
        color: pal.yolk, roughness: 0.12, metalness: 0.04,
        emissive: pal.yolk, emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: pal.yolk, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matWoodCoaster = makeMat('mat_trivet_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matSpoonWood = makeMat('mat_spoon_wood', 'wood_natural', {
        color: pal.spoon, roughness: 0.66, metalness: 0.02, microKind: 'wood'
    });
    const matSteam = makeMat('mat_soup_steam', 'glass_clear', {
        color: pal.steam, roughness: 0.35, metalness: 0.0, transparent: true,
        opacity: nightMode ? 0.42 : 0.28, side: THREE.FrontSide, depthWrite: false,
        emissive: pal.steam, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: pal.steam, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matFrontCrest = makeCanvasDecal('mat_bowl_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = '#2F5D62';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#C94A38';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.05, r * 0.26, 0, Math.PI);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.028;
        for (const sx of [-0.14, 0, 0.14]) {
            ctx.beginPath();
            ctx.moveTo(cx + sx * r, cy - r * 0.16);
            ctx.quadraticCurveTo(cx + (sx - 0.06) * r, cy - r * 0.34, cx + (sx + 0.04) * r, cy - r * 0.50);
            ctx.stroke();
        }
        ctx.fillStyle = '#2F5D62';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('HOT SOUP', cx, cy + r * 0.52, r * 1.25);
    }, { size: 512, clipCircle: true, roughness: 0.32, metalness: 0.05 });

    const matBackStamp = makeCanvasDecal('mat_bowl_kiln_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.18)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KILN', cx, cy - r * 0.14, r * 1.3);
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.fillText('NO.08', cx, cy + r * 0.26, r * 1.2);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.soupType] || PALETTES.pumpkin_creamy;
        const cHex = rHex(applied.accentColor, p.ceramic);
        const gHex = rHex(applied.accentColor, p.brothGlow);
        if (matByName.mat_bowl_ceramic) matByName.mat_bowl_ceramic.color.set(cHex);
        if (matByName.mat_bowl_inner) matByName.mat_bowl_inner.color.set(p.inner);
        if (matByName.mat_bowl_rim_trim) matByName.mat_bowl_rim_trim.color.set(p.rim);
        if (matByName.mat_soup_broth) {
            matByName.mat_soup_broth.color.set(p.broth);
            setDayEmissive(matByName.mat_soup_broth, '#000000', 0.0);
            setNightEmissive(matByName.mat_soup_broth, gHex, 0.38);
        }
        if (matByName.mat_soup_swirl) matByName.mat_soup_swirl.color.set(p.swirl);
        if (matByName.mat_soup_crouton) matByName.mat_soup_crouton.color.set(p.crouton);
        if (matByName.mat_soup_herb) matByName.mat_soup_herb.color.set(p.herb);
        if (matByName.mat_soup_yolk) {
            matByName.mat_soup_yolk.color.set(p.yolk);
            setDayEmissive(matByName.mat_soup_yolk, p.yolk, 0.12);
            setNightEmissive(matByName.mat_soup_yolk, gHex, 0.95);
        }
        if (matByName.mat_trivet_wood) matByName.mat_trivet_wood.color.set(p.wood);
        if (matByName.mat_spoon_wood) matByName.mat_spoon_wood.color.set(p.spoon);
        if (matByName.mat_soup_steam) {
            matByName.mat_soup_steam.color.set(p.steam);
            setDayEmissive(matByName.mat_soup_steam, p.steam, 0.08);
            setNightEmissive(matByName.mat_soup_steam, gHex, 0.55);
        }
    });

    // 1. Optional Wooden Trivet Coaster (y = 0 .. trivetH)
    if (hasSpoonAndGarnish) {
        const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCoaster * 0.92, 0],
            [L.rCoaster, 0.005 * S],
            [L.rCoaster, L.trivetH - 0.005 * S],
            [L.rCoaster * 0.95, L.trivetH],
            [L.rFoot * 1.06, L.trivetH],
            [L.rFoot * 1.02, L.trivetH - 0.004 * S],
            [0, L.trivetH - 0.004 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('trivet_wood_coaster', coasterGeo, matWoodCoaster)));
        coasterGeo.dispose();

        const inlayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCoaster * 0.78, L.trivetH - 0.001 * S],
            [L.rCoaster * 0.85, L.trivetH - 0.001 * S],
            [L.rCoaster * 0.85, L.trivetH + 0.003 * S],
            [L.rCoaster * 0.78, L.trivetH + 0.003 * S]
        ], 24));
        animGroup.add(makeMesh('trivet_brass_inlay', inlayGeo, matRimTrim));
        inlayGeo.dispose();
    }

    // 2. Watertight Hollow Ceramic Bowl Shell
    const outerPts = [
        [0, L.trivetH],
        [L.rFoot * 0.94, L.trivetH],
        [L.rFoot, L.trivetH + 0.004 * S],
        [L.rFoot * 0.97, L.trivetH + L.footH]
    ];
    for (let i = 1; i <= 7; i++) {
        const yLoc = L.footH + (i / 7) * (L.bowlH - L.footH - 0.012 * S);
        outerPts.push([evalOuterR(yLoc), L.trivetH + yLoc]);
    }
    outerPts.push(
        [L.rRim + 0.006 * S, L.bowlTopY - 0.005 * S],
        [L.rRim, L.bowlTopY],
        [L.rRim - L.wallT * 0.55, L.bowlTopY + 0.002 * S],
        [L.rRim - L.wallT, L.bowlTopY - 0.006 * S]
    );
    for (let i = 6; i >= 1; i--) {
        const yW = L.innerFloorY + (i / 7) * (L.bowlTopY - 0.012 * S - L.innerFloorY);
        outerPts.push([evalInnerR(yW), yW]);
    }
    outerPts.push([0, L.innerFloorY]);

    const bowlGeo = makeLatheProfile(outerPts, 28);
    const bowlMesh = markNamedPart(makeMesh('bowl_outer_shell', bowlGeo, matCeramic));
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Inner glaze liner disc for crisp two-tone interior contrast
    const linerPts = [[0, L.innerFloorY + 0.003 * S]];
    for (let i = 1; i <= 6; i++) {
        const yW = L.innerFloorY + 0.004 * S + (i / 6) * (L.bowlTopY - 0.014 * S - L.innerFloorY);
        linerPts.push([evalInnerR(yW) - 0.0025 * S, yW]);
    }
    linerPts.push([L.rRim - L.wallT - 0.002 * S, L.bowlTopY - 0.010 * S]);
    const linerGeo = makeLatheProfile(linerPts, 24);
    animGroup.add(makeMesh('bowl_inner_glaze', linerGeo, matCeramicInner));
    linerGeo.dispose();

    // Gilded lip rim band & stepped foot ring trim
    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRim - L.wallT * 0.65, L.bowlTopY - 0.003 * S],
        [L.rRim + 0.009 * S, L.bowlTopY - 0.008 * S],
        [L.rRim + 0.009 * S, L.bowlTopY + 0.002 * S],
        [L.rRim - L.wallT * 0.45, L.bowlTopY + 0.005 * S],
        [L.rRim - L.wallT * 0.72, L.bowlTopY + 0.001 * S]
    ], 26));
    animGroup.add(markNamedPart(makeMesh('bowl_rim_band', rimBandGeo, matRimTrim)));
    rimBandGeo.dispose();

    const footTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.96, L.trivetH + 0.003 * S],
        [L.rFoot * 1.045, L.trivetH + 0.005 * S],
        [L.rFoot * 1.045, L.trivetH + L.footH * 0.85],
        [L.rFoot * 0.96, L.trivetH + L.footH * 0.92]
    ], 22));
    animGroup.add(makeMesh('bowl_foot_trim', footTrimGeo, matRimTrim));
    footTrimGeo.dispose();

    // 3. Sculpted Side Lug Handles (+X / -X) with brass mounting studs
    const hYBot = L.bowlH * 0.46;
    const hYTop = L.bowlH * 0.78;
    const hRBot = evalOuterR(hYBot);
    const hRTop = evalOuterR(hYTop);
    const studGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const handlePts = [
            [sgn * (hRTop - 0.012 * S), L.trivetH + hYTop, 0],
            [sgn * (hRTop + 0.032 * S), L.trivetH + hYTop + 0.006 * S, 0],
            [sgn * (Math.max(hRTop, hRBot) + 0.044 * S), L.trivetH + (hYTop + hYBot) * 0.5, 0],
            [sgn * (hRBot + 0.028 * S), L.trivetH + hYBot - 0.004 * S, 0],
            [sgn * (hRBot - 0.012 * S), L.trivetH + hYBot, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.012 * S, 0.014 * S, 0.015 * S, 0.013 * S, 0.012 * S], 12, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh(`bowl_handle_${sideTag}`, handleGeo, matCeramic)));
        handleGeo.dispose();

        for (const [si, sy, sr] of [[1, hYTop, hRTop], [2, hYBot, hRBot]]) {
            const stud = makeMesh(`bowl_handle_stud_${sideTag}${si}`, studGeo, matRimTrim);
            stud.position.set(sgn * (sr + 0.003 * S), L.trivetH + sy, 0);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // 4. Glossy Broth Surface with Concave Meniscus & Ripples
    const rBroth = evalInnerR(L.brothY) + 0.003 * S;
    const brothGeo = makeLatheProfile([
        [0, L.innerFloorY + 0.010 * S],
        [rBroth * 0.92, L.innerFloorY + 0.010 * S],
        [rBroth, L.brothY + 0.0035 * S],
        [rBroth * 0.90, L.brothY],
        [rBroth * 0.55, L.brothY + 0.0018 * S],
        [rBroth * 0.25, L.brothY - 0.001 * S],
        [0, L.brothY + 0.001 * S]
    ], 26);
    animGroup.add(markNamedPart(makeMesh('soup_broth_surface', brothGeo, matBroth)));
    brothGeo.dispose();

    // 5. Core Toppings (Present across all presets for rich top-down silhouette)
    const swirlPts = [];
    for (let i = 0; i <= 18; i++) {
        const t = i / 18;
        const ang = t * Math.PI * 3.2 + 0.4;
        const rad = rBroth * (0.08 + t * 0.56);
        swirlPts.push([Math.cos(ang) * rad, L.brothY + 0.0022 * S, Math.sin(ang) * rad]);
    }
    const swirlGeo = makeTaperedTube(swirlPts, 0.0048 * S, 24, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('soup_cream_swirl', swirlGeo, matSwirl)));
    swirlGeo.dispose();

    const croutonGeo = makeRoundedBox(L.rCrouton * 1.9, L.rCrouton * 1.15, L.rCrouton * 1.75, 0.005 * S, 2, 2.35);
    const croutonCoords = [
        [0.036, 0.028, 0.35],
        [0.062, -0.012, 1.10],
        [-0.018, -0.056, -0.62]
    ];
    for (let i = 0; i < croutonCoords.length; i++) {
        const [cx, cz, ry] = croutonCoords[i];
        const m = makeMesh(`soup_crouton_${i + 1}`, croutonGeo, matCrouton);
        m.position.set(cx * S, L.brothY + 0.003 * S, cz * S);
        m.rotation.set((rand() - 0.5) * 0.14, ry, (rand() - 0.5) * 0.14);
        animGroup.add(m);
    }
    croutonGeo.dispose();

    const ringPts = [];
    for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rScallion, 0, Math.sin(a) * L.rScallion]);
    }
    const scallionGeo = makeTaperedTube(ringPts, 0.0038 * S, 12, 6, { closed: true });
    const scallionCoords = [
        [-0.058, -0.022],
        [0.014, 0.068],
        [-0.025, 0.052],
        [0.052, 0.056]
    ];
    for (let i = 0; i < scallionCoords.length; i++) {
        const [sx, sz] = scallionCoords[i];
        const sc = makeMesh(`soup_scallion_${i + 1}`, scallionGeo, matHerb);
        sc.position.set(sx * S, L.brothY + 0.0025 * S, sz * S);
        sc.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(sc);
    }
    scallionGeo.dispose();

    const leafPts = [
        [0, 0], [0.014 * S, 0.010 * S], [0.016 * S, 0.028 * S],
        [0, 0.044 * S], [-0.016 * S, 0.028 * S], [-0.014 * S, 0.010 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.0035 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.003 * S });
    for (const [li, lx, lz, lry] of [[1, 0.004, -0.008, 0.45], [2, -0.016, 0.006, -1.35]]) {
        const leaf = makeMesh(`soup_herb_leaf_${li}`, leafGeo, matHerb);
        leaf.position.set(lx * S, L.brothY + 0.003 * S, lz * S);
        leaf.rotation.set(0.08, lry, -0.06);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const oilDropGeo = makeSmoothBlob(0.010 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.35, scaleZ: 1.0, seed: 11 });
    for (const [oi, ox, oz, os] of [[1, 0.072, 0.032, 1.0], [2, -0.068, 0.038, 0.85], [3, -0.008, 0.086, 0.78]]) {
        const drop = makeMesh(`soup_oil_drop_${oi}`, oilDropGeo, matYolk);
        drop.position.set(ox * S, L.brothY + 0.0015 * S, oz * S);
        drop.scale.setScalar(os);
        animGroup.add(drop);
    }
    oilDropGeo.dispose();

    // 6. Optional Hero Garnish, Beechwood Soup Spoon & Stylized Rising Steam
    if (hasSpoonAndGarnish) {
        // Halved soft-boiled seasoned egg
        const eggWhiteGeo = makeSmoothBlob(0.034 * S, { wSeg: 14, hSeg: 10, amp: 0.04, scaleX: 1.15, scaleY: 0.42, scaleZ: 0.88, seed: 21 });
        const eggWhite = markNamedPart(makeMesh('garnish_egg_white', eggWhiteGeo, matSwirl));
        eggWhite.position.set(-0.052 * S, L.brothY + 0.004 * S, 0.026 * S);
        eggWhite.rotation.set(0.06, 0.42, -0.05);
        animGroup.add(eggWhite);
        eggWhiteGeo.dispose();

        const eggYolkGeo = makeSmoothBlob(0.017 * S, { wSeg: 12, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 0.58, scaleZ: 0.96, seed: 22 });
        const eggYolk = markNamedPart(makeMesh('garnish_egg_yolk', eggYolkGeo, matYolk));
        eggYolk.position.set(-0.048 * S, L.brothY + 0.012 * S, 0.028 * S);
        animGroup.add(eggYolk);
        eggYolkGeo.dispose();

        // Two roasted mushroom slices
        const mushPts = [
            [-0.014 * S, 0], [0.014 * S, 0], [0.012 * S, 0.016 * S],
            [0.026 * S, 0.022 * S], [0.020 * S, 0.038 * S], [0, 0.044 * S],
            [-0.020 * S, 0.038 * S], [-0.026 * S, 0.022 * S], [-0.012 * S, 0.016 * S]
        ];
        const mushGeo = makeBeveledExtrude(mushPts, 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S });
        for (const [mi, mx, mz, mry] of [[1, 0.018, -0.072, 0.35], [2, -0.042, -0.062, -0.55]]) {
            const mush = makeMesh(`garnish_mushroom_${mi}`, mushGeo, matCrouton);
            mush.position.set(mx * S, L.brothY + 0.0025 * S, mz * S);
            mush.rotation.set(0.08, mry, 0.04);
            animGroup.add(mush);
        }
        mushGeo.dispose();

        // Resting Beechwood Soup Spoon leaning cleanly across right-rear rim
        const spoonPivot = mountPivotAtLocal('spoon_pivot', animGroup, [0.042 * S, L.brothY + 0.006 * S, -0.026 * S], {
            role: 'utensil_rest', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-15, 25], y: [-35, 35] }
        });
        const spoonHost = makeOffsetGroup(spoonPivot, 'spoon_offset', { rot: [0, -0.58, 0] });

        const scoopGeo = makeSmoothBlob(0.034 * S, { wSeg: 14, hSeg: 10, amp: 0.03, scaleX: 0.78, scaleY: 0.34, scaleZ: 1.18, seed: 31 });
        const scoopMesh = markNamedPart(makeMesh('spoon_scoop_head', scoopGeo, matSpoonWood));
        scoopMesh.position.set(0, 0, 0);
        scoopMesh.rotation.set(-0.14, 0, 0);
        spoonHost.add(scoopMesh);
        scoopGeo.dispose();

        const rimDropY = L.bowlTopY - L.brothY + 0.012 * S;
        const handlePts = [
            [0, 0.002 * S, -0.022 * S],
            [0, rimDropY * 0.45, -0.078 * S],
            [0, rimDropY + 0.004 * S, -0.145 * S],
            [0, rimDropY + 0.046 * S, -0.215 * S]
        ];
        const spoonHandleGeo = makeTaperedTube(handlePts, [0.0085 * S, 0.0095 * S, 0.011 * S, 0.0135 * S], 14, 8, {
            profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0]
        });
        spoonHost.add(markNamedPart(makeMesh('spoon_handle', spoonHandleGeo, matSpoonWood)));
        spoonHandleGeo.dispose();

        const hookGeo = makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.1, scaleY: 0.75, scaleZ: 0.9, seed: 33 });
        const hookMesh = makeMesh('spoon_end_knuckle', hookGeo, matRimTrim);
        hookMesh.position.set(0, rimDropY + 0.047 * S, -0.218 * S);
        spoonHost.add(hookMesh);
        hookGeo.dispose();

        // Stylized rising steam wisps on energy_core pivot
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowlTopY + 0.025 * S, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.008, bobHz: 0.75 }
        });
        const wispSpecs = [
            [1, -0.036, 0.018, 0.088],
            [2, 0.028, -0.024, 0.105],
            [3, 0.006, 0.036, 0.076]
        ];
        for (const [wi, wx, wz, wh] of wispSpecs) {
            const wispPts = [
                [wx * S, 0, wz * S],
                [(wx + 0.014) * S, wh * 0.35 * S, (wz - 0.010) * S],
                [(wx - 0.012) * S, wh * 0.72 * S, (wz + 0.012) * S],
                [(wx + 0.006) * S, wh * S, wz * S]
            ];
            const wispGeo = makeTaperedTube(wispPts, [0.004 * S, 0.011 * S, 0.009 * S, 0.0025 * S], 12, 8, { profile: 'round' });
            const wispMesh = makeMesh(`steam_wisp_${wi}`, wispGeo, matSteam, false);
            wispMesh.userData.allowFloat = true;
            corePivot.add(wispMesh);
            wispGeo.dispose();
        }
    }

    // 7. Conformal Front Crest & Rear Kiln Stamp Decals (4-View Detail)
    mountSurfaceDecal('bowl_front_crest', bowlMesh, matFrontCrest, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.006 * S]
    });
    mountSurfaceDecal('bowl_back_stamp', bowlMesh, matBackStamp, [0.048 * S, 0.048 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.010 * S]
    });

    // 8. Standard Pickup Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.trivetH + L.bowlH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_soup_bowl_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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