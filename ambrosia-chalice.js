// Asset: ambrosia_chalice | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Olympian gilded ambrosia chalice with fluted marble plinth, velvet knop, lotus ribs, laurel medallions, winged handles & hovering nectar halo.
export const meta = {
    id: 'ambrosia_chalice',
    name: 'Ambrosia Chalice',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'mythic_relic'],
    sceneTags: ['chalice', 'ambrosia', 'goblet', 'elixir', 'loot', 'pickup', 'greco_roman', 'olympian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.80, min: 0.35, max: 0.94, step: 0.05 },
        stemHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasWingedHandles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olympian Ambrosia', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.80, stemHeight: 1.0, hasWingedHandles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Votive Cup', values: { rarity: 'rare', accentColor: '', fillRatio: 0.45, stemHeight: 0.75, hasWingedHandles: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Nectar Goblet', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.94, stemHeight: 1.25, hasWingedHandles: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Ambrosia', values: { rarity: 'epic', accentColor: '#FFAE2B', fillRatio: 0.85, stemHeight: 1.05, hasWingedHandles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceremonial Chalice', values: { rarity: 'epic', accentColor: '#FF3B6B', fillRatio: 0.70, stemHeight: 0.80, hasWingedHandles: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['olympian_laurel_crown', 'nectar_amphora_flask', 'sunforged_marble_altar', 'celestial_offering_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        makeFeatherGeo, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.94, 0.80);
    const stemHeight = clamp(options.stemHeight, 0.75, 1.25, 1.0);
    const hasWingedHandles = options.hasWingedHandles !== undefined ? Boolean(options.hasWingedHandles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, stemHeight, hasWingedHandles, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { metal: '#C4CDD8', trim: '#5B6472', marble: '#EEF3F7', velvet: '#2F6FD6', liquid: '#3B8C5A', gem: '#00E5FF' },
        epic: { metal: '#D8965E', trim: '#6B4834', marble: '#F3E8D8', velvet: '#6D3B8C', liquid: '#A371F7', gem: '#FF3B6B' },
        legendary: { metal: '#D4A24C', trim: '#7A5424', marble: '#FFF6E5', velvet: '#C93B4B', liquid: '#FFAE2B', gem: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const nectarHex = resolveHex(accentColor, pal.liquid);
    const gemHex = resolveHex(accentColor, pal.gem);

    const footH = 0.058 * S;
    const stemH = 0.132 * S * stemHeight;
    const bowlBaseY = footH + stemH;
    const bowlH = 0.186 * S;
    const L = strictLayout({
        S,
        rFoot: 0.116 * S,
        footH,
        rStem: 0.028 * S,
        stemH,
        rKnop: 0.048 * S,
        knopY: footH + stemH * 0.52,
        bowlBaseY,
        bowlH,
        rBowlBot: 0.056 * S,
        rBowlMid: 0.134 * S,
        rBowlRim: 0.150 * S,
        wallT: 0.014 * S,
        topY: bowlBaseY + bowlH,
        rHalo: 0.098 * S,
        rOrb: 0.028 * S
    });

    const matGold = makeMat('mat_chalice_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_chalice_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoMode: 'warm'
    });
    const matMarble = makeMat('mat_chalice_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.84, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_chalice_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matAmbrosia = makeMat('mat_ambrosia_liquid', 'emissive_core', {
        color: nectarHex, roughness: 0.12, metalness: 0.06,
        emissive: nectarHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: nectarHex, dayEmissiveIntensity: 0.38,
        nightEmissive: nectarHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matGem = makeMat('mat_chalice_gem', 'glass_clear', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_chalice_halo', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        aoAxis: 'radial_y',
        emissive: nectarHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: nectarHex, dayEmissiveIntensity: 0.08,
        nightEmissive: nectarHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_olympian_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.48;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
        grad.addColorStop(0, '#FFF6E5');
        grad.addColorStop(0.55, '#E4B75B');
        grad.addColorStop(1, '#7A5424');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#523414';
        ctx.lineWidth = r * 0.08;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx + Math.cos(a) * r * 0.58, cy + Math.sin(a) * r * 0.58);
            ctx.rotate(a + Math.PI * 0.5);
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 0.075, r * 0.16, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const rad = i % 2 === 0 ? r * 0.36 : r * 0.16;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const nHex = rHex(applied.accentColor, p.liquid);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_chalice_gold) matByName.mat_chalice_gold.color.set(p.metal);
        if (matByName.mat_chalice_trim) matByName.mat_chalice_trim.color.set(p.trim);
        if (matByName.mat_chalice_marble) matByName.mat_chalice_marble.color.set(p.marble);
        if (matByName.mat_chalice_velvet) matByName.mat_chalice_velvet.color.set(p.velvet);
        if (matByName.mat_ambrosia_liquid) {
            matByName.mat_ambrosia_liquid.color.set(nHex);
            setDayEmissive(matByName.mat_ambrosia_liquid, nHex, 0.38);
            setNightEmissive(matByName.mat_ambrosia_liquid, nHex, 1.35);
        }
        if (matByName.mat_chalice_gem) {
            matByName.mat_chalice_gem.color.set(gHex);
            setDayEmissive(matByName.mat_chalice_gem, gHex, 0.18);
            setNightEmissive(matByName.mat_chalice_gem, gHex, 0.95);
        }
        if (matByName.mat_chalice_halo) {
            matByName.mat_chalice_halo.color.set(p.metal);
            setDayEmissive(matByName.mat_chalice_halo, nHex, 0.08);
            setNightEmissive(matByName.mat_chalice_halo, nHex, 0.65);
        }
    });

    const bodyGroup = makeGroup('chalice_body_group');
    animGroup.add(bodyGroup);

    const segLathe = lodSeg(24, 14);

    // 1. Stepped Pedestal Base (Gold Rim + Recessed Marble Plinth + Bronze Collar)
    const footGoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 1.02, 0.012 * S],
        [L.rFoot * 0.92, 0.022 * S],
        [L.rFoot * 0.78, 0.024 * S],
        [0, 0.024 * S]
    ], segLathe));
    bodyGroup.add(markNamedPart(makeMesh('chalice_foot_base', footGoldGeo, matGold)));
    footGoldGeo.dispose();

    const marblePlinthGeo = makeLatheProfile([
        [0, 0.022 * S],
        [L.rFoot * 0.80, 0.022 * S],
        [L.rFoot * 0.74, 0.044 * S],
        [L.rFoot * 0.56, L.footH],
        [0, L.footH]
    ], segLathe);
    bodyGroup.add(markNamedPart(makeMesh('chalice_marble_plinth', marblePlinthGeo, matMarble)));
    marblePlinthGeo.dispose();

    const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.004 * S],
        [L.rFoot * 0.52, L.footH - 0.004 * S],
        [L.rFoot * 0.48, L.footH + 0.014 * S],
        [L.rStem * 1.24, L.footH + 0.022 * S],
        [0, L.footH + 0.022 * S]
    ], segLathe));
    bodyGroup.add(makeMesh('chalice_foot_collar', footCollarGeo, matTrim));
    footCollarGeo.dispose();

    const footFluteCount = 8;
    for (let i = 0; i < footFluteCount; i++) {
        const a = (i / footFluteCount) * Math.PI * 2;
        const c = Math.cos(a), s = Math.sin(a);
        const fluteGeo = makeTaperedTube([
            [c * (L.rFoot * 0.84), 0.018 * S, s * (L.rFoot * 0.84)],
            [c * (L.rFoot * 0.77), 0.038 * S, s * (L.rFoot * 0.77)],
            [c * (L.rFoot * 0.56), L.footH + 0.002 * S, s * (L.rFoot * 0.56)]
        ], [0.009 * S, 0.007 * S, 0.006 * S], 6, 6, { profile: 'd_trim' });
        bodyGroup.add(makeMesh(`chalice_foot_rib_${i + 1}`, fluteGeo, matGold));
        fluteGeo.dispose();
    }

    // 2. Sculpted Fluted Stem & Velvet-Wrapped Central Knop
    const stemGeo = makeLatheProfile([
        [0, L.footH + 0.014 * S],
        [L.rStem * 1.18, L.footH + 0.014 * S],
        [L.rStem * 0.86, L.footH + L.stemH * 0.28],
        [L.rStem * 1.05, L.knopY - 0.022 * S],
        [L.rStem * 1.05, L.knopY + 0.022 * S],
        [L.rStem * 0.88, L.footH + L.stemH * 0.78],
        [L.rBowlBot * 0.88, L.bowlBaseY + 0.006 * S],
        [0, L.bowlBaseY + 0.006 * S]
    ], segLathe);
    bodyGroup.add(markNamedPart(makeMesh('chalice_stem_column', stemGeo, matMarble)));
    stemGeo.dispose();

    const knopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.knopY - 0.028 * S],
        [L.rStem * 1.25, L.knopY - 0.028 * S],
        [L.rKnop, L.knopY - 0.010 * S],
        [L.rKnop * 1.04, L.knopY],
        [L.rKnop, L.knopY + 0.010 * S],
        [L.rStem * 1.25, L.knopY + 0.028 * S],
        [0, L.knopY + 0.028 * S]
    ], segLathe));
    bodyGroup.add(markNamedPart(makeMesh('chalice_stem_knop', knopGeo, matGold)));
    knopGeo.dispose();

    for (const [kTag, dy] of [['bot', -0.030 * S], ['top', 0.030 * S]]) {
        const wrapGeo = makeLatheProfile([
            [0, L.knopY + dy - 0.008 * S],
            [L.rStem * 1.38, L.knopY + dy - 0.006 * S],
            [L.rStem * 1.38, L.knopY + dy + 0.006 * S],
            [0, L.knopY + dy + 0.008 * S]
        ], 16);
        bodyGroup.add(makeMesh(`chalice_velvet_band_${kTag}`, wrapGeo, matVelvet));
        wrapGeo.dispose();
    }

    const knopGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
    const knopBezelGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.012 * S, 0.005 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const c = Math.cos(a), s = Math.sin(a);
        const bezel = makeMesh(`chalice_knop_bezel_${i + 1}`, knopBezelGeo, matTrim);
        bezel.position.set(c * (L.rKnop * 0.96), L.knopY, s * (L.rKnop * 0.96));
        bezel.rotation.y = -a + Math.PI * 0.5;
        bodyGroup.add(bezel);

        const gem = makeMesh(`chalice_knop_gem_${i + 1}`, knopGemGeo, matGem, false);
        gem.position.set(c * (L.rKnop + 0.006 * S), L.knopY, s * (L.rKnop + 0.006 * S));
        gem.scale.set(1.0, 1.15, 0.72);
        gem.rotation.y = -a + Math.PI * 0.5;
        bodyGroup.add(gem);
    }
    knopGemGeo.dispose();
    knopBezelGeo.dispose();

    // 3. Calyx & Hollow Gilded Chalice Bowl (Watertight Lathe with Physical Wall Thickness)
    const evalBowlOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.bowlBaseY) / L.bowlH));
        if (u < 0.35) {
            const t = u / 0.35;
            return L.rBowlBot + (L.rBowlMid - L.rBowlBot) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.35) / 0.65;
        return L.rBowlMid + (L.rBowlRim - L.rBowlMid) * (0.25 * t + 0.75 * t * t);
    };
    const evalBowlInnerR = (y) => Math.max(0.016 * S, evalBowlOuterR(y) - L.wallT);

    const bowlPairs = [[0, L.bowlBaseY]];
    const bowlSteps = 10;
    for (let i = 0; i <= bowlSteps; i++) {
        const y = L.bowlBaseY + (i / bowlSteps) * L.bowlH;
        bowlPairs.push([evalBowlOuterR(y), y]);
    }
    bowlPairs.push([L.rBowlRim + 0.008 * S, L.topY + 0.003 * S]);
    bowlPairs.push([L.rBowlRim + 0.002 * S, L.topY + 0.011 * S]);
    bowlPairs.push([L.rBowlRim - L.wallT * 0.65, L.topY + 0.009 * S]);
    for (let i = bowlSteps; i >= 1; i--) {
        const y = L.bowlBaseY + 0.022 * S + ((i - 1) / (bowlSteps - 1)) * (L.bowlH - 0.024 * S);
        bowlPairs.push([evalBowlInnerR(y), y]);
    }
    bowlPairs.push([0, L.bowlBaseY + 0.022 * S]);

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPairs, segLathe));
    const bowlMesh = markNamedPart(makeMesh('chalice_gilded_bowl', bowlGeo, matGold));
    bodyGroup.add(bowlMesh);
    bowlGeo.dispose();

    const calyxCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bowlBaseY - 0.008 * S],
        [L.rBowlBot * 1.12, L.bowlBaseY - 0.006 * S],
        [L.rBowlBot * 1.24, L.bowlBaseY + 0.010 * S],
        [L.rBowlBot * 1.04, L.bowlBaseY + 0.020 * S],
        [0, L.bowlBaseY + 0.020 * S]
    ], segLathe));
    bodyGroup.add(makeMesh('chalice_calyx_collar', calyxCollarGeo, matTrim));
    calyxCollarGeo.dispose();

    // 4. Opaque Glossy Ambrosia Nectar + Meniscus Bubbles (Zero Z-Sort Risk)
    const liqBotY = L.bowlBaseY + 0.026 * S;
    const liqTopY = liqBotY + (L.bowlH - 0.036 * S) * fillRatio;
    const rLiqTop = evalBowlInnerR(liqTopY) - 0.003 * S;
    const liqPairs = [[0, liqBotY]];
    for (let i = 0; i <= 5; i++) {
        const y = liqBotY + (i / 5) * (liqTopY - liqBotY);
        liqPairs.push([evalBowlInnerR(y) - 0.003 * S, y]);
    }
    liqPairs.push([rLiqTop * 0.72, liqTopY + 0.005 * S]);
    liqPairs.push([rLiqTop * 0.34, liqTopY + 0.009 * S]);
    liqPairs.push([0, liqTopY + 0.010 * S]);

    const liqGeo = makeLatheProfile(liqPairs, segLathe);
    bodyGroup.add(markNamedPart(makeMesh('chalice_ambrosia_nectar', liqGeo, matAmbrosia, false)));
    liqGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, bz, bs] of [
        [1, 0.32, 0.24, 1.05],
        [2, -0.38, 0.16, 0.85],
        [3, 0.14, -0.42, 0.92],
        [4, -0.22, -0.32, 0.74],
        [5, 0.46, -0.10, 0.68]
    ]) {
        const bub = makeMesh(`ambrosia_meniscus_pearl_${bi}`, bubbleGeo, matAmbrosia, false);
        bub.position.set(bx * rLiqTop, liqTopY + 0.004 * S, bz * rLiqTop);
        bub.scale.set(bs, bs * 0.65, bs);
        bodyGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 5. Sculpted Lotus Ribs, Rim Pearls & Front/Back Olympian Medallions
    const lotusCount = 8;
    for (let i = 0; i < lotusCount; i++) {
        const ang = (i + 0.5) * (Math.PI * 2 / lotusCount);
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 5; k++) {
            const y = L.bowlBaseY + 0.010 * S + (k / 5) * (L.bowlH * 0.66);
            const r = evalBowlOuterR(y) + 0.005 * S;
            ribPts.push([c * r, y, s * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.011 * S, 0.010 * S, 0.008 * S, 0.006 * S, 0.003 * S], 8, 6, { profile: 'd_trim' });
        bodyGroup.add(makeMesh(`chalice_lotus_rib_${i + 1}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    const rimPearlGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const pearlCount = 12;
    for (let i = 0; i < pearlCount; i++) {
        const a = (i / pearlCount) * Math.PI * 2;
        const pearl = makeMesh(`chalice_rim_pearl_${i + 1}`, rimPearlGeo, matGold);
        pearl.position.set(Math.cos(a) * (L.rBowlRim + 0.004 * S), L.topY + 0.007 * S, Math.sin(a) * (L.rBowlRim + 0.004 * S));
        bodyGroup.add(pearl);
    }
    rimPearlGeo.dispose();

    const medY = L.bowlBaseY + L.bowlH * 0.56;
    const rMedBase = evalBowlOuterR(medY) + 0.004 * S;
    const medDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.007 * S],
        [0.036 * S, -0.007 * S],
        [0.040 * S, 0.002 * S],
        [0.036 * S, 0.007 * S],
        [0, 0.007 * S]
    ], 16));
    for (const [mTag, sgnZ, faceDir] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const med = makeMesh(`chalice_medallion_${mTag}`, medDiscGeo, matTrim);
        med.rotation.x = Math.PI * 0.5;
        med.position.set(0, medY, sgnZ * rMedBase);
        bodyGroup.add(med);
        mountSurfaceDecal(`chalice_crest_decal_${mTag}`, med, matCrestDecal, [0.062 * S, 0.062 * S], {
            face: faceDir, shape: 'circle', surfaceOffset: 0.0045, parent: bodyGroup
        });
    }
    medDiscGeo.dispose();

    // 6. Conditional Structure: Winged Olympian Handles + Hovering Celestial Halo & Ambrosia Orb
    if (hasWingedHandles) {
        const yBotAnchor = L.bowlBaseY + L.bowlH * 0.24;
        const yTopAnchor = L.bowlBaseY + L.bowlH * 0.88;
        const rBotAnchor = evalBowlOuterR(yBotAnchor) - 0.010 * S;
        const rTopAnchor = evalBowlOuterR(yTopAnchor) - 0.010 * S;

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const handlePts = [
                [sgn * rBotAnchor, yBotAnchor, 0],
                [sgn * (rBotAnchor + 0.058 * S), yBotAnchor + 0.010 * S, 0],
                [sgn * (L.rBowlRim + 0.072 * S), L.bowlBaseY + L.bowlH * 0.62, 0],
                [sgn * (L.rBowlRim + 0.056 * S), L.topY + 0.032 * S, 0],
                [sgn * (rTopAnchor + 0.018 * S), L.topY + 0.006 * S, 0],
                [sgn * rTopAnchor, yTopAnchor, 0]
            ];
            const handleGeo = makeTaperedTube(handlePts, [0.011 * S, 0.013 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 14, 8, { profile: 'd_trim' });
            bodyGroup.add(markNamedPart(makeMesh(`chalice_handle_${sideTag}`, handleGeo, matGold)));
            handleGeo.dispose();

            for (let fi = 0; fi < 3; fi++) {
                const fLen = (0.056 - fi * 0.010) * S;
                const fGeo = makeFeatherGeo(fLen, 0.020 * S, 0.006 * S, { side: sideTag, style: 'seraphim_mecha', droop: 0.08 });
                const feather = makeMesh(`chalice_wing_feather_${sideTag}_${fi + 1}`, fGeo, matGold);
                feather.position.set(
                    sgn * (L.rBowlRim + (0.052 + fi * 0.008) * S),
                    L.bowlBaseY + L.bowlH * (0.86 - fi * 0.14),
                    0
                );
                feather.rotation.set(-0.35 + fi * 0.12, sgn * (Math.PI * 0.5), sgn * (0.42 + fi * 0.18));
                bodyGroup.add(feather);
                fGeo.dispose();
            }
        }

        const haloY = L.topY + 0.076 * S;
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, haloY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'halo_ring_offset', { rot: [0.18, 0, -0.10] });

        const haloPts = [];
        const haloSegs = 24;
        for (let i = 0; i < haloSegs; i++) {
            const a = (i / haloSegs) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.0065 * S, haloSegs, 6, { closed: true, profile: 'd_trim' });
        const haloMesh = markNamedPart(makeMesh('chalice_celestial_halo', haloGeo, matHalo, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const haloPipGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pip = makeMesh(`chalice_halo_star_${i + 1}`, haloPipGeo, matGem, false);
            pip.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        haloPipGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, haloY, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
        });
        const orbGeo = makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1));
        const orbMesh = markNamedPart(makeMesh('chalice_ambrosia_orb', orbGeo, matAmbrosia, false));
        orbMesh.scale.set(0.88, 1.25, 0.88);
        orbMesh.userData.allowFloat = true;
        corePivot.add(orbMesh);
        orbGeo.dispose();

        const dropGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const [di, dx, dy, dz] of [
            [1, 0.036, -0.026, 0.020],
            [2, -0.032, -0.018, -0.024],
            [3, 0.010, -0.036, -0.030]
        ]) {
            const drop = makeMesh(`chalice_ambrosia_droplet_${di}`, dropGeo, matAmbrosia, false);
            drop.position.set(dx * S, dy * S, dz * S);
            drop.userData.allowFloat = true;
            corePivot.add(drop);
        }
        dropGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.topY * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(bodyGroup, { name: 'col_chalice_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}