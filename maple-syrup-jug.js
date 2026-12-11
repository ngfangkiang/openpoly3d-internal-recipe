// Asset: maple_syrup_jug | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage earthenware stoneware jug with glazed syrup, finger loop, sap-plug cork, tied twine strap, and a conformed canvas decal label.

export const meta = {
    id: 'maple_syrup_jug',
    name: 'Maple Syrup Jug',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'culinary_food'],
    sceneTags: ['food', 'consumable', 'syrup', 'nature', 'cozy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['uncommon', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sapFillRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.50, max: 0.90, step: 0.05 },
        hasWrappedStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Sweet Maple', values: { rarity: 'epic', accentColor: '', sapFillRatio: 0.75, hasWrappedStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pint Juglet', values: { rarity: 'uncommon', accentColor: '', sapFillRatio: 0.50, hasWrappedStrap: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Forest Barrel Jug', values: { rarity: 'legendary', accentColor: '', sapFillRatio: 0.90, hasWrappedStrap: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glowing Forest Nectar', values: { rarity: 'epic', accentColor: '#FF9E2C', sapFillRatio: 0.80, hasWrappedStrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dark Charcoal Reserve', values: { rarity: 'legendary', accentColor: '#C93B4B', sapFillRatio: 0.70, hasWrappedStrap: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_elixir_flask', 'cozy_artisan_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['uncommon', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sapFillRatio = clamp(options.sapFillRatio, 0.50, 0.90, 0.75);
    const hasWrappedStrap = options.hasWrappedStrap !== undefined ? Boolean(options.hasWrappedStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, sapFillRatio, hasWrappedStrap, nightMode, scale: S });

    const PALETTES = {
        uncommon: { body: '#E2C285', glaze: '#8B5A32', strap: '#5A3A22', glow: '#FF9E2C' },
        epic: { body: '#FFF6E5', glaze: '#5A3A22', strap: '#9C6B3F', glow: '#FF9E2C' },
        legendary: { body: '#525964', glaze: '#D4A24C', strap: '#8B5A32', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.12 * S,
        rBelly: 0.16 * S,
        rNeck: 0.052 * S,
        rLip: 0.068 * S,
        bodyH: 0.24 * S,
        neckH: 0.08 * S,
        totalH: 0.32 * S
    });

    const matStoneware = makeMat('mat_jug_stoneware', 'stone_mineral', { color: pal.body, roughness: 0.86, metalness: 0.02 });
    const matGlaze = makeMat('mat_jug_glaze', 'primary_surface', { color: pal.glaze, roughness: 0.16, metalness: 0.05, surfaceFinish: 'glossy' });
    const matStrap = makeMat('mat_jug_strap', 'cloth_accent', { color: pal.strap, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matCork = makeMat('mat_jug_cork', 'wood_natural', { color: '#8B5A32', roughness: 0.80, metalness: 0.02, microKind: 'cork' });
    const matGlow = makeMat('mat_jug_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jug_stoneware) matByName.mat_jug_stoneware.color.set(p.body);
        if (matByName.mat_jug_glaze) matByName.mat_jug_glaze.color.set(p.glaze);
        if (matByName.mat_jug_strap) matByName.mat_jug_strap.color.set(p.strap);
        if (matByName.mat_jug_glow) {
            matByName.mat_jug_glow.color.set(g);
            setDayEmissive(matByName.mat_jug_glow, g, 0.20);
            setNightEmissive(matByName.mat_jug_glow, g, 1.60);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        if (u < 0.25) {
            return L.rBase + (L.rBelly - L.rBase) * (u / 0.25);
        } else if (u < 0.80) {
            return L.rBelly;
        } else {
            return L.rBelly - (L.rBelly - L.rNeck) * ((u - 0.80) / 0.20);
        }
    };

    // 1. Bottom Stoneware Body
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.90, 0], [L.rBase, 0.012 * S], [L.rBelly * 0.95, L.bodyH * 0.25],
        [L.rBelly, L.bodyH * 0.40], [L.rBelly, L.bodyH * 0.70], [L.rBelly * 0.90, L.bodyH * 0.80],
        [L.rNeck, L.bodyH * 0.92], [L.rNeck * 0.92, L.bodyH * 0.92], [0, L.bodyH * 0.92]
    ], 18));
    const mainBodyMesh = makeMesh('jug_stoneware_base', bodyGeo, matStoneware);
    animGroup.add(markNamedPart(mainBodyMesh));
    bodyGeo.dispose();

    // 2. Top Glazed Shoulder and Spout
    const glazeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH * 0.88], [L.rBelly * 0.82, L.bodyH * 0.88], [L.rBelly * 0.90, L.bodyH * 0.80],
        [L.rBelly * 0.94, L.bodyH * 0.84], [L.rBelly * 0.88, L.bodyH * 0.90], [L.rNeck * 1.08, L.bodyH],
        [L.rNeck, L.bodyH + 0.01 * S], [L.rNeck, L.bodyH + L.neckH], [L.rLip, L.bodyH + L.neckH],
        [L.rLip * 0.90, L.bodyH + L.neckH + 0.008 * S], [0, L.bodyH + L.neckH + 0.008 * S]
    ], 18));
    animGroup.add(makeMesh('jug_top_glaze', glazeGeo, matGlaze));
    glazeGeo.dispose();

    // 3. Earthenware sap level glow ring (representing sap within if in night mode)
    if (nightMode) {
        const glowRingGeo = makeLatheProfile([
            [L.rBelly * 1.006, L.bodyH * sapFillRatio], [L.rBelly * 1.012, L.bodyH * sapFillRatio],
            [L.rBelly * 1.012, L.bodyH * sapFillRatio + 0.006 * S], [L.rBelly * 1.006, L.bodyH * sapFillRatio + 0.006 * S]
        ], 24);
        animGroup.add(makeMesh('jug_sap_level_glow', glowRingGeo, matGlow, false));
        glowRingGeo.dispose();
    }

    // 4. Glazed Finger Loop Handle (Archetype Asymmetry focal accent)
    const handlePts = [];
    const steps = 10;
    const centerZ = L.rBelly * 0.72;
    const startY = L.bodyH * 0.75;
    const endY = L.bodyH + L.neckH * 0.45;
    for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const ang = -Math.PI * 0.5 + t * Math.PI;
        const y = (startY + endY) * 0.5 + (endY - startY) * 0.5 * Math.sin(ang);
        const z = centerZ + 0.046 * S * Math.cos(ang);
        handlePts.push([0, y, z]);
    }
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.015 * S, 12, 8, { profile: 'round' }));
    animGroup.add(makeMesh('jug_finger_loop', handleGeo, matGlaze));
    handleGeo.dispose();

    // 5. Wooden Sap-Plug Stopper
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH - 0.015 * S], [L.rNeck * 0.88, L.bodyH + L.neckH - 0.015 * S],
        [L.rNeck * 0.95, L.bodyH + L.neckH + 0.024 * S], [L.rNeck * 1.05, L.bodyH + L.neckH + 0.045 * S],
        [0, L.bodyH + L.neckH + 0.048 * S]
    ], 12);
    animGroup.add(makeMesh('jug_sap_stopper', corkGeo, matCork));
    corkGeo.dispose();

    // 6. Cozy Wrapped Twine / Rope (Tied around Neck base)
    if (hasWrappedStrap) {
        const ribbonGeo = bakeConvexEdgeHighlight(wrapRibbonOnSurface(
            (y) => evalOuterR(y) + 0.004 * S,
            L.bodyH - 0.012 * S,
            L.bodyH + 0.012 * S,
            { turns: 2.2, samples: 48, thickness: 0.003 * S, width: 0.008 * S, profile: 'strap' }
        ));
        animGroup.add(makeMesh('jug_tied_twine', ribbonGeo, matStrap));
        ribbonGeo.dispose();

        // Twine Hanging Ends Garnish
        const endPts1 = [
            [0.002 * S, L.bodyH, L.rBelly * 0.90],
            [-0.015 * S, L.bodyH - 0.035 * S, L.rBelly * 0.93],
            [-0.005 * S, L.bodyH - 0.075 * S, L.rBelly * 0.94]
        ];
        const tassel1 = makeTaperedTube(endPts1, [0.003 * S, 0.001 * S], 8, 4, { profile: 'round' });
        animGroup.add(makeMesh('jug_twine_tassel_l', tassel1, matStrap));
        tassel1.dispose();

        const endPts2 = [
            [-0.002 * S, L.bodyH, L.rBelly * 0.90],
            [0.018 * S, L.bodyH - 0.042 * S, L.rBelly * 0.92],
            [0.012 * S, L.bodyH - 0.080 * S, L.rBelly * 0.93]
        ];
        const tassel2 = makeTaperedTube(endPts2, [0.003 * S, 0.001 * S], 8, 4, { profile: 'round' });
        animGroup.add(makeMesh('jug_twine_tassel_r', tassel2, matStrap));
        tassel2.dispose();
    }

    // 7. Decorative Autumn Maple Leaf Decal Label on Front Face
    const matLabel = makeCanvasDecal('decal_maple_label', (ctx, w, h) => {
        // Full-bleed cozy beige rustic frame
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);

        // Nested border line
        ctx.lineWidth = Math.round(w * 0.04);
        ctx.strokeStyle = '#5A3A22';
        ctx.strokeRect(Math.round(w * 0.08), Math.round(h * 0.08), Math.round(w * 0.84), Math.round(h * 0.84));

        // Hand-drawn stylized autumn maple leaf silhouette in center
        ctx.fillStyle = '#C93B4B'; // Cape red
        ctx.beginPath();
        const cx = w * 0.5;
        const cy = h * 0.46;
        const r = w * 0.28;

        // Leaf points
        ctx.moveTo(cx, cy - r);
        ctx.lineTo(cx + r * 0.32, cy - r * 0.25);
        ctx.lineTo(cx + r * 0.84, cy - r * 0.32);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.05);
        ctx.lineTo(cx + r * 0.76, cy + r * 0.52);
        ctx.lineTo(cx, cy + r * 0.22);
        ctx.lineTo(cx - r * 0.76, cy + r * 0.52);
        ctx.lineTo(cx - r * 0.42, cy + r * 0.05);
        ctx.lineTo(cx - r * 0.84, cy - r * 0.32);
        ctx.lineTo(cx - r * 0.32, cy - r * 0.25);
        ctx.closePath();
        ctx.fill();

        // Little leaf stem
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = Math.round(w * 0.05);
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.22);
        ctx.quadraticCurveTo(cx - w * 0.05, cy + r * 0.62, cx - w * 0.12, cy + r * 0.75);
        ctx.stroke();

        // "MAPLE" text below label
        ctx.fillStyle = '#3A414A';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAPLE', cx, h * 0.84, w * 0.80);
    }, { width: 128, height: 128, roughness: 0.80, metalness: 0.02, transparent: false });

    // Mount conformed surface decal directly to front belly (+Z side)
    mountSurfaceDecal('jug_maple_decal', mainBodyMesh, matLabel, [0.08 * S, 0.08 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 8. Colliders and Pickup Sockets
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_jug_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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