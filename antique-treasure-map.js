// Asset: antique_treasure_map | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Unrolled Pirate Treasure Map Diorama

export const meta = {
    id: 'antique_treasure_map',
    name: 'Antique Treasure Map',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_clue'],
    sceneTags: ['treasure', 'map', 'scroll', 'pirate', 'compass', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scrollWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.32, max: 0.56, step: 0.04 },
        hasCompassAndSeal: { type: 'boolean', group: 'structure', default: true },
        hasCornerWeights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Captain Chart',
            values: { rarity: 'epic', accentColor: '', scrollWidth: 0.44, hasCompassAndSeal: true, hasCornerWeights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Torn Pocket Scroll',
            values: { rarity: 'common', accentColor: '', scrollWidth: 0.32, hasCompassAndSeal: false, hasCornerWeights: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Admiral Atlas',
            values: { rarity: 'legendary', accentColor: '', scrollWidth: 0.56, hasCompassAndSeal: true, hasCornerWeights: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Arcane Moonlit Chart',
            values: { rarity: 'epic', accentColor: '#00E5FF', scrollWidth: 0.48, hasCompassAndSeal: true, hasCornerWeights: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Navigator Seal Scroll',
            values: { rarity: 'rare', accentColor: '#FF9E2C', scrollWidth: 0.40, hasCompassAndSeal: true, hasCornerWeights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'brass_navigator_compass', 'pirate_spyglass_relic', 'gold_doubloon_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scrollWidth = clamp(options.scrollWidth, 0.32, 0.56, 0.44);
    const hasCompassAndSeal = options.hasCompassAndSeal !== undefined ? Boolean(options.hasCompassAndSeal) : true;
    const hasCornerWeights = options.hasCornerWeights !== undefined ? Boolean(options.hasCornerWeights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, scrollWidth, hasCompassAndSeal, hasCornerWeights, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { parchment: '#E8D9B5', leather: '#63432B', wood: '#8B5E3C', brass: '#B69156', seal: '#A3323B', core: '#FF9E2C' },
        rare: { parchment: '#EFE2C2', leather: '#4B3626', wood: '#7D5130', brass: '#C8A054', seal: '#2F6FD6', core: '#00E5FF' },
        epic: { parchment: '#F2E4C4', leather: '#5A3A22', wood: '#6E4726', brass: '#D4A24C', seal: '#C93B4B', core: '#FF3B6B' },
        legendary: { parchment: '#F7EBD0', leather: '#4A2B1D', wood: '#5C381E', brass: '#E6B84C', seal: '#B81D38', core: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const mapW = scrollWidth * S;
    const mapD = 0.34 * S;
    const folioH = 0.012 * S;
    const sheetH = 0.012 * S;
    const rRoll = 0.036 * S;
    const sheetTopY = folioH + sheetH;

    const L = strictLayout({
        S,
        mapW,
        mapD,
        folioW: mapW + 0.028 * S,
        folioD: mapD + 0.026 * S,
        folioH,
        sheetH,
        sheetY: folioH + sheetH * 0.5,
        sheetTopY,
        rRoll,
        rollX: mapW * 0.5 + rRoll * 0.52,
        rollLen: mapD + 0.014 * S,
        rRod: 0.013 * S,
        rodLen: mapD + 0.088 * S,
        rFinial: 0.021 * S,
        pinX: mapW * 0.03,
        pinZ: -mapD * 0.03,
        rCompass: 0.044 * S,
        compassX: mapW * 0.27,
        compassZ: mapD * 0.23,
        rSeal: 0.028 * S,
        sealX: -mapW * 0.28,
        sealZ: mapD * 0.26,
        rCoin: 0.021 * S,
        coinX: -mapW * 0.27,
        coinZ: -mapD * 0.24,
        rLoupe: 0.026 * S,
        loupeX: mapW * 0.24,
        loupeZ: -mapD * 0.24
    });

    const matParchment = makeMat('mat_map_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.86, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matParchmentEdge = makeMat('mat_map_parchment_edge', 'primary_surface', {
        color: '#D7C297', roughness: 0.88, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_map_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGold = makeMat('mat_gold_coins', 'metal_hardware', {
        color: '#E8BA4A', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
        color: pal.seal, roughness: 0.42, metalness: 0.04
    });
    const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_arcane_x_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matChartDecal = makeCanvasDecal('mat_map_chart_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);

        // Aged parchment inner frame & nautical latitude/longitude grid
        ctx.strokeStyle = 'rgba(110, 72, 38, 0.38)';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, w - 56, h - 56);

        ctx.strokeStyle = 'rgba(122, 84, 48, 0.20)';
        ctx.lineWidth = 1.5;
        for (let i = 1; i < 6; i++) {
            const gx = 28 + ((w - 56) * i) / 6;
            const gy = 28 + ((h - 56) * i) / 6;
            ctx.beginPath(); ctx.moveTo(gx, 28); ctx.lineTo(gx, h - 28); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(28, gy); ctx.lineTo(w - 28, gy); ctx.stroke();
        }

        // Island shoreline outer water ripple
        ctx.fillStyle = 'rgba(102, 146, 152, 0.24)';
        ctx.beginPath();
        ctx.moveTo(w * 0.19, h * 0.56);
        ctx.bezierCurveTo(w * 0.14, h * 0.28, w * 0.42, h * 0.16, w * 0.64, h * 0.22);
        ctx.bezierCurveTo(w * 0.86, h * 0.28, w * 0.88, h * 0.62, w * 0.72, h * 0.78);
        ctx.bezierCurveTo(w * 0.54, h * 0.88, w * 0.26, h * 0.80, w * 0.19, h * 0.56);
        ctx.closePath();
        ctx.fill();

        // Main island landmass
        ctx.fillStyle = 'rgba(205, 172, 114, 0.58)';
        ctx.strokeStyle = '#5C3B22';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.23, h * 0.55);
        ctx.bezierCurveTo(w * 0.20, h * 0.34, w * 0.42, h * 0.22, w * 0.62, h * 0.27);
        ctx.bezierCurveTo(w * 0.80, h * 0.32, w * 0.81, h * 0.58, w * 0.68, h * 0.72);
        ctx.bezierCurveTo(w * 0.52, h * 0.80, w * 0.29, h * 0.74, w * 0.23, h * 0.55);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Secondary islet
        ctx.beginPath();
        ctx.ellipse(w * 0.79, h * 0.24, w * 0.06, h * 0.04, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Stylized mountain peaks
        ctx.strokeStyle = '#6A4528';
        ctx.lineWidth = 3.5;
        for (const [mx, my, ms] of [[0.38, 0.40, 26], [0.45, 0.36, 32], [0.52, 0.41, 24]]) {
            ctx.beginPath();
            ctx.moveTo(w * mx - ms, h * my + ms * 0.65);
            ctx.lineTo(w * mx, h * my - ms * 0.55);
            ctx.lineTo(w * mx + ms, h * my + ms * 0.65);
            ctx.stroke();
        }

        // Dashed pirate trail leading to center X
        ctx.strokeStyle = '#7A2828';
        ctx.lineWidth = 5;
        ctx.setLineDash([12, 10]);
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.64);
        ctx.quadraticCurveTo(w * 0.36, h * 0.54, w * 0.44, h * 0.62);
        ctx.quadraticCurveTo(w * 0.50, h * 0.66, w * 0.53, h * 0.47);
        ctx.stroke();
        ctx.setLineDash([]);

        // Bold crimson X marks the spot (aligned near center-top pin)
        const cx = w * 0.53;
        const cy = h * 0.47;
        ctx.strokeStyle = '#C92A38';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - 22, cy - 22); ctx.lineTo(cx + 22, cy + 22);
        ctx.moveTo(cx + 22, cy - 22); ctx.lineTo(cx - 22, cy + 22);
        ctx.stroke();

        // Mini nautical compass rose in bottom-left
        const rx = w * 0.16;
        const ry = h * 0.80;
        ctx.strokeStyle = '#5C3B22';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(rx, ry, 28, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#5C3B22';
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx + Math.cos(a - 0.25) * 10, ry + Math.sin(a - 0.25) * 10);
            ctx.lineTo(rx + Math.cos(a) * 32, ry + Math.sin(a) * 32);
            ctx.lineTo(rx + Math.cos(a + 0.25) * 10, ry + Math.sin(a + 0.25) * 10);
            ctx.closePath();
            ctx.fill();
        }

        // Title cartouche at top
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 24px serif';
        ctx.textAlign = 'center';
        ctx.fillText('ISLA DORADA', w * 0.50, 62, w * 0.55);
    }, { width: 512, height: 512, roughness: 0.85, metalness: 0.0, transparent: true });

    const matCompassDial = makeCanvasDecal('mat_compass_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#FAF0D7';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = '#4A3320';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx.stroke();

        for (let i = 0; i < 16; i++) {
            const a = (i * Math.PI) / 8;
            const inner = i % 4 === 0 ? r * 0.64 : r * 0.78;
            ctx.lineWidth = i % 4 === 0 ? 5 : 2.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
            ctx.lineTo(cx + Math.cos(a) * (r - 10), cy + Math.sin(a) * (r - 10));
            ctx.stroke();
        }

        // 8-point star rose
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.55);
        ctx.lineTo(cx + 14, cy);
        ctx.lineTo(cx - 14, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.55);
        ctx.lineTo(cx + 14, cy);
        ctx.lineTo(cx - 14, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#4A3320';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - r * 0.72, 36);
        ctx.fillText('S', cx, cy + r * 0.72, 36);
        ctx.fillText('E', cx + r * 0.72, cy, 36);
        ctx.fillText('W', cx - r * 0.72, cy, 36);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.05, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_map_parchment) matByName.mat_map_parchment.color.set(p.parchment);
        if (matByName.mat_map_leather) matByName.mat_map_leather.color.set(p.leather);
        if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
        if (matByName.mat_arcane_x_core) {
            matByName.mat_arcane_x_core.color.set(c);
            setDayEmissive(matByName.mat_arcane_x_core, c, 0.35);
            setNightEmissive(matByName.mat_arcane_x_core, c, 1.55);
        }
    });

    // 1. Primary Base: Stitched Leather Expedition Folio Pad (grounded at y = 0)
    const folioGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.folioW, L.folioH, L.folioD, 0.005 * S, 2, 2.3));
    const folioMesh = markNamedPart(makeMesh('map_leather_folio', folioGeo, matLeather));
    folioMesh.position.set(0, L.folioH * 0.5, 0);
    animGroup.add(folioMesh);
    folioGeo.dispose();

    // Brass corner guards protecting the leather folio corners
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.folioH + 0.004 * S, 0.036 * S, 0.004 * S, 1, 2.4));
    for (const [gi, sx, sz] of [
        ['fl', -1, 1], ['fr', 1, 1], ['bl', -1, -1], ['br', 1, -1]
    ]) {
        const guard = makeMesh(`folio_corner_guard_${gi}`, guardGeo, matBrass);
        guard.position.set(sx * (L.folioW * 0.5 - 0.015 * S), L.folioH * 0.5 + 0.001 * S, sz * (L.folioD * 0.5 - 0.015 * S));
        animGroup.add(guard);
    }
    guardGeo.dispose();

    // Twin leather binding straps wrapping across the back/bottom edge
    const strapGeo = makeRoundedBox(0.022 * S, L.folioH + 0.007 * S, L.folioD + 0.010 * S, 0.003 * S, 1, 2.2);
    for (const [si, sx] of [['l', -1], ['r', 1]]) {
        const strap = makeMesh(`folio_leather_strap_${si}`, strapGeo, matLeather);
        strap.position.set(sx * L.mapW * 0.34, L.folioH * 0.5 + 0.001 * S, 0);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    // 2. Primary Hero: Unrolled Parchment Sheet + High-Res Chart Decal
    const sheetGeo = makeRoundedBox(L.mapW, L.sheetH, L.mapD, 0.004 * S, 2, 2.35);
    const sheetMesh = markNamedPart(makeMesh('map_parchment_sheet', sheetGeo, matParchment));
    sheetMesh.position.set(0, L.sheetY, 0);
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    mountSurfaceDecal('map_chart_decal', sheetMesh, matChartDecal, [L.mapW * 0.90, L.mapD * 0.88], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Secondary Massing: Left & Right Rolled Parchment Cylinders, Turned Wood Spindles & Brass Finials
    const halfRoll = L.rollLen * 0.5;
    const rollGeo = makeLatheProfile([
        [0, -halfRoll], [L.rRoll * 0.92, -halfRoll], [L.rRoll, -halfRoll + 0.012 * S],
        [L.rRoll, halfRoll - 0.012 * S], [L.rRoll * 0.92, halfRoll], [0, halfRoll]
    ], 16);
    const lipGeo = makeRoundedBox(0.026 * S, L.sheetH * 1.15, L.mapD - 0.008 * S, 0.004 * S, 1, 2.3);
    const halfRod = L.rodLen * 0.5;
    const rodGeo = makeLatheProfile([
        [0, -halfRod], [L.rRod, -halfRod], [L.rRod, halfRod], [0, halfRod]
    ], 12);
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rRod * 1.25, 0], [L.rFinial, 0.012 * S], [L.rFinial * 0.95, 0.024 * S],
        [L.rRod * 0.85, 0.032 * S], [L.rFinial * 0.62, 0.042 * S], [0, 0.048 * S]
    ], 14));
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRoll * 0.96, -0.012 * S], [L.rRoll * 1.09, -0.010 * S],
        [L.rRoll * 1.09, 0.010 * S], [L.rRoll * 0.96, 0.012 * S]
    ], 16));

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const rx = sgn * L.rollX;
        const ry = L.rRoll;

        const rollMesh = markNamedPart(makeMesh(`scroll_roll_${side}`, rollGeo, matParchmentEdge));
        rollMesh.rotation.x = Math.PI * 0.5;
        rollMesh.position.set(rx, ry, 0);
        animGroup.add(rollMesh);

        // Smooth parchment bridge from flat map into roll cylinder
        const lipMesh = makeMesh(`scroll_lip_${side}`, lipGeo, matParchment);
        lipMesh.position.set(sgn * (L.mapW * 0.5 - 0.004 * S), L.sheetY + 0.003 * S, 0);
        lipMesh.rotation.z = sgn * 0.24;
        animGroup.add(lipMesh);

        // Turned dark-wood central spindle rod
        const rodMesh = makeMesh(`scroll_wood_rod_${side}`, rodGeo, matWood);
        rodMesh.rotation.x = Math.PI * 0.5;
        rodMesh.position.set(rx, ry, 0);
        animGroup.add(rodMesh);

        // Front & back brass finials
        for (const [endTag, zSgn] of [['f', 1], ['b', -1]]) {
            const finial = makeMesh(`scroll_finial_${side}_${endTag}`, finialGeo, matBrass);
            finial.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            finial.position.set(rx, ry, zSgn * (halfRod - 0.004 * S));
            animGroup.add(finial);
        }

        // Twin brass retainer bands around each parchment roll
        for (const [bIdx, zOff] of [[1, -0.32], [2, 0.32]]) {
            const band = makeMesh(`scroll_band_${side}_${bIdx}`, bandGeo, matBrass);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(rx, ry, L.rollLen * zOff);
            animGroup.add(band);
        }
    }
    rollGeo.dispose();
    lipGeo.dispose();
    rodGeo.dispose();
    finialGeo.dispose();
    bandGeo.dispose();

    // 4. Energy Core Waypoint Pin at the "X" Mark (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.pinX, L.sheetTopY, L.pinZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const pinBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S], [0.017 * S, -0.004 * S], [0.019 * S, 0.006 * S],
        [0.014 * S, 0.012 * S], [0, 0.012 * S]
    ], 12));
    corePivot.add(makeMesh('waypoint_pin_bezel', pinBezelGeo, matBrass));
    pinBezelGeo.dispose();

    const gemRawGeo = makeLatheProfile([
        [0, 0.006 * S], [0.012 * S, 0.016 * S], [0.014 * S, 0.028 * S], [0, 0.042 * S]
    ], 6);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    corePivot.add(markNamedPart(makeMesh('waypoint_gem_core', gemGeo, matCore)));
    gemGeo.dispose();

    // 5. Optional Structure Group A: Brass Pocket Compass & Crimson Wax Seal
    if (hasCompassAndSeal) {
        const compYaw = -0.30 + (rand() - 0.5) * 0.14;
        const compH = 0.022 * S;
        const compBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.002 * S], [L.rCompass * 0.92, -0.002 * S], [L.rCompass, compH * 0.35],
            [L.rCompass, compH * 0.85], [L.rCompass * 0.84, compH], [0, compH]
        ], 20));
        const compBody = markNamedPart(makeMesh('compass_brass_case', compBaseGeo, matBrass));
        compBody.position.set(L.compassX, L.sheetTopY, L.compassZ);
        compBody.rotation.y = compYaw;
        animGroup.add(compBody);
        compBaseGeo.dispose();

        const compRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCompass * 0.80, compH - 0.002 * S], [L.rCompass * 0.98, compH - 0.002 * S],
            [L.rCompass * 0.98, compH + 0.007 * S], [L.rCompass * 0.82, compH + 0.007 * S],
            [L.rCompass * 0.80, compH - 0.002 * S]
        ], 20));
        const compRim = makeMesh('compass_bezel_rim', compRimGeo, matBrass);
        compRim.position.set(L.compassX, L.sheetTopY, L.compassZ);
        animGroup.add(compRim);
        compRimGeo.dispose();

        // Circular compass rose dial decal (strictly <= flatCapDiameter * 0.90)
        const dialD = L.rCompass * 1.56;
        mountSurfaceDecal('compass_dial_decal', compBody, matCompassDial, [dialD, dialD], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
        });

        // Sculpted magnetic needle & center pivot cap
        const needlePts = [[0, L.rCompass * 0.62], [0.005 * S, 0], [0, -L.rCompass * 0.62], [-0.005 * S, 0]];
        const needleGeo = makeBeveledExtrude(needlePts, 0.003 * S, 0.001 * S, { axis: 'y' });
        const needleMesh = makeMesh('compass_needle', needleGeo, matSeal);
        needleMesh.position.set(L.compassX, L.sheetTopY + compH + 0.0035 * S, L.compassZ);
        needleMesh.rotation.y = compYaw + 0.42;
        animGroup.add(needleMesh);
        needleGeo.dispose();

        const capPinGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const capPin = makeMesh('compass_needle_pin', capPinGeo, matGold);
        capPin.position.set(L.compassX, L.sheetTopY + compH + 0.0055 * S, L.compassZ);
        animGroup.add(capPin);
        capPinGeo.dispose();

        // Domed glass crystal cover
        const domeGeo = makeLatheProfile([
            [L.rCompass * 0.82, compH + 0.004 * S], [L.rCompass * 0.64, compH + 0.012 * S],
            [L.rCompass * 0.32, compH + 0.016 * S], [0, compH + 0.017 * S]
        ], 16);
        const domeMesh = makeMesh('compass_glass_dome', domeGeo, matGlass, false);
        domeMesh.position.set(L.compassX, L.sheetTopY, L.compassZ);
        animGroup.add(domeMesh);
        domeGeo.dispose();

        // Crown stem & hanging bail loop
        const crownX = L.compassX + Math.sin(compYaw) * (L.rCompass + 0.006 * S);
        const crownZ = L.compassZ + Math.cos(compYaw) * (L.rCompass + 0.006 * S);
        const crownGeo = makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.008 * S, 0.010 * S], [0.005 * S, 0.014 * S], [0, 0.014 * S]
        ], 10);
        const crownMesh = makeMesh('compass_crown_stem', crownGeo, matBrass);
        crownMesh.position.set(crownX, L.sheetTopY + compH * 0.48, crownZ);
        crownMesh.rotation.order = 'YXZ';
        crownMesh.rotation.y = compYaw;
        crownMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(crownMesh);
        crownGeo.dispose();

        const bailPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bailPts.push([Math.cos(a) * 0.012 * S, 0, Math.sin(a) * 0.012 * S]);
        }
        const bailGeo = makeTaperedTube(bailPts, 0.0028 * S, 12, 6, { closed: true });
        const bailMesh = makeMesh('compass_bail_ring', bailGeo, matBrass);
        bailMesh.position.set(
            L.compassX + Math.sin(compYaw) * (L.rCompass + 0.020 * S),
            L.sheetTopY + compH * 0.48,
            L.compassZ + Math.cos(compYaw) * (L.rCompass + 0.020 * S)
        );
        bailMesh.rotation.y = compYaw;
        animGroup.add(bailMesh);
        bailGeo.dispose();

        // Crimson Wax Seal + Ribbons at front-left corner
        const sealBlobGeo = makeSmoothBlob(L.rSeal, { wSeg: 14, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.06, scaleY: 0.24, scaleZ: 0.96, seed: 17 });
        const sealMesh = markNamedPart(makeMesh('map_wax_seal', sealBlobGeo, matSeal));
        sealMesh.position.set(L.sealX, L.sheetTopY + 0.003 * S, L.sealZ);
        animGroup.add(sealMesh);
        sealBlobGeo.dispose();

        const sealRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rSeal * 0.62, 0], [L.rSeal * 0.78, 0], [L.rSeal * 0.78, 0.008 * S],
            [L.rSeal * 0.62, 0.008 * S], [L.rSeal * 0.62, 0]
        ], 14));
        const sealRim = makeMesh('wax_seal_stamp_rim', sealRimGeo, matSeal);
        sealRim.position.set(L.sealX, L.sheetTopY + 0.003 * S, L.sealZ);
        animGroup.add(sealRim);
        sealRimGeo.dispose();

        const sealEmblemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
        const sealEmblem = makeMesh('wax_seal_emblem', sealEmblemGeo, matGold);
        sealEmblem.scale.set(1.0, 0.35, 1.0);
        sealEmblem.position.set(L.sealX, L.sheetTopY + 0.010 * S, L.sealZ);
        animGroup.add(sealEmblem);
        sealEmblemGeo.dispose();

        for (const [rIdx, rPts] of [
            [1, [
                [L.sealX, L.sheetTopY + 0.002 * S, L.sealZ],
                [L.sealX + 0.026 * S, L.sheetTopY + 0.003 * S, L.sealZ + 0.022 * S],
                [L.sealX + 0.056 * S, L.sheetTopY + 0.002 * S, L.sealZ + 0.032 * S]
            ]],
            [2, [
                [L.sealX, L.sheetTopY + 0.002 * S, L.sealZ],
                [L.sealX - 0.014 * S, L.sheetTopY + 0.003 * S, L.sealZ + 0.028 * S],
                [L.sealX - 0.022 * S, L.sheetTopY + 0.002 * S, L.sealZ + 0.054 * S]
            ]]
        ]) {
            const ribGeo = makeTaperedTube(rPts, [0.008 * S, 0.007 * S, 0.005 * S], 8, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] });
            animGroup.add(makeMesh(`wax_seal_ribbon_${rIdx}`, ribGeo, matSeal));
            ribGeo.dispose();
        }
    }

    // 6. Optional Structure Group B: Gold Doubloon Stack & Brass Magnifying Loupe Paperweight
    if (hasCornerWeights) {
        const coinH = 0.0055 * S;
        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoin, 0], [L.rCoin, coinH], [L.rCoin * 0.80, coinH],
            [L.rCoin * 0.78, coinH * 0.72], [0, coinH * 0.72]
        ], 14));
        const coinOffsets = [
            [0, 0, 0],
            [0.004 * S, coinH * 0.96, -0.003 * S],
            [-0.003 * S, coinH * 1.92, 0.004 * S],
            [0.024 * S, 0, 0.016 * S]
        ];
        for (let i = 0; i < coinOffsets.length; i++) {
            const [ox, oy, oz] = coinOffsets[i];
            const coin = makeMesh(`gold_doubloon_${i + 1}`, coinGeo, matGold);
            coin.position.set(L.coinX + ox, L.sheetTopY + oy - 0.001 * S, L.coinZ + oz);
            coin.rotation.y = (rand() - 0.5) * 1.6;
            animGroup.add(coin);
        }
        coinGeo.dispose();

        // Compact Brass Magnifying Loupe resting at back-right quadrant (strictly inside parchment bounds)
        const loupeH = 0.014 * S;
        const loupeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rLoupe * 0.78, -0.001 * S], [L.rLoupe, -0.001 * S],
            [L.rLoupe * 1.04, loupeH * 0.5], [L.rLoupe, loupeH],
            [L.rLoupe * 0.78, loupeH], [L.rLoupe * 0.78, -0.001 * S]
        ], 16));
        const loupeRim = markNamedPart(makeMesh('loupe_brass_frame', loupeRimGeo, matBrass));
        loupeRim.position.set(L.loupeX, L.sheetTopY, L.loupeZ);
        animGroup.add(loupeRim);
        loupeRimGeo.dispose();

        const loupeLensGeo = makeLatheProfile([
            [0, loupeH * 0.25], [L.rLoupe * 0.80, loupeH * 0.35],
            [L.rLoupe * 0.80, loupeH * 0.65], [0, loupeH * 0.88]
        ], 14);
        const loupeLens = makeMesh('loupe_glass_lens', loupeLensGeo, matGlass, false);
        loupeLens.position.set(L.loupeX, L.sheetTopY, L.loupeZ);
        animGroup.add(loupeLens);
        loupeLensGeo.dispose();

        // Short turned walnut & brass loupe handle pointing inward (-X, +Z) so it never overhangs edges
        const handleAng = -2.68;
        const hDirX = Math.cos(handleAng);
        const hDirZ = -Math.sin(handleAng);
        const handlePts = [
            [L.loupeX + hDirX * (L.rLoupe - 0.003 * S), L.sheetTopY + loupeH * 0.45, L.loupeZ + hDirZ * (L.rLoupe - 0.003 * S)],
            [L.loupeX + hDirX * (L.rLoupe + 0.044 * S), L.sheetTopY + loupeH * 0.45, L.loupeZ + hDirZ * (L.rLoupe + 0.044 * S)]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.0055 * S, 0.0075 * S], 8, 8);
        animGroup.add(makeMesh('loupe_wood_handle', handleGeo, matWood));
        handleGeo.dispose();

        const pommelGeo = new THREE.SphereGeometry(0.0082 * S, 8, 6);
        const pommel = makeMesh('loupe_brass_pommel', pommelGeo, matBrass);
        pommel.position.set(
            L.loupeX + hDirX * (L.rLoupe + 0.046 * S),
            L.sheetTopY + loupeH * 0.45,
            L.loupeZ + hDirZ * (L.rLoupe + 0.046 * S)
        );
        animGroup.add(pommel);
        pommelGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.sheetTopY + 0.035 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_treasure_map_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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