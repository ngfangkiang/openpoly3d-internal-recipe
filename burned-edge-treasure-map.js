// Asset: burned_edge_treasure_map | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted unfurled pirate treasure map with jagged charred edges, rolled scroll ends,
// 512px cartography decal, stamped wax seal, brass pocket compass, doubloons, and dagger pin.

export const meta = {
    id: 'burned_edge_treasure_map',
    name: 'Burned Edge Treasure Map',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_map', 'tabletop_prop'],
    sceneTags: ['treasure_map', 'pirate', 'parchment', 'scroll', 'burned', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['common', 'rare', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mapWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasNavigatorTools: { type: 'boolean', group: 'structure', default: true },
        hasDaggerPin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Captain Cursed Chart',
            values: { rarity: 'legendary', accentColor: '', mapWidth: 1.0, hasNavigatorTools: true, hasDaggerPin: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Singed Pocket Scroll',
            values: { rarity: 'common', accentColor: '', mapWidth: 0.82, hasNavigatorTools: false, hasDaggerPin: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Admiral Chart',
            values: { rarity: 'legendary', accentColor: '', mapWidth: 1.22, hasNavigatorTools: true, hasDaggerPin: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Smoldering Invisible Ink',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', mapWidth: 1.05, hasNavigatorTools: true, hasDaggerPin: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Royal Navigator Chart',
            values: { rarity: 'rare', accentColor: '#2F6FD6', mapWidth: 0.95, hasNavigatorTools: true, hasDaggerPin: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'brass_pirate_spyglass', 'golden_doubloon_pouch', 'pirate_cutlass_sword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeRoundedBox,
        makeTaperedTube, makeDiamondBlade, makeSmoothBlob, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mapWidth = clamp(options.mapWidth, 0.80, 1.25, 1.0);
    const hasNavigatorTools = options.hasNavigatorTools !== undefined ? Boolean(options.hasNavigatorTools) : true;
    const hasDaggerPin = options.hasDaggerPin !== undefined ? Boolean(options.hasDaggerPin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, mapWidth, hasNavigatorTools, hasDaggerPin, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { parchment: '#DFC597', hardware: '#8E99A8', wax: '#B8333D', inkGlow: '#FF9E2C', wood: '#6E4726', ribbon: '#8C2D36' },
        rare: { parchment: '#EFE0BE', hardware: '#D4A24C', wax: '#2F6FD6', inkGlow: '#00E5FF', wood: '#7E522B', ribbon: '#2454A6' },
        legendary: { parchment: '#E8CC93', hardware: '#E3B34C', wax: '#C93B4B', inkGlow: '#FF9E2C', wood: '#5A371D', ribbon: '#A6293B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const accentHex = resolveHex(accentColor, pal.wax);
    const glowHex = resolveHex(accentColor, pal.inkGlow);

    const L = strictLayout({
        S,
        halfW: 0.235 * mapWidth * S,
        halfD: 0.168 * S,
        sheetY: 0.015 * S,
        sheetThick: 0.010 * S,
        sheetBevel: 0.0025 * S,
        charThick: 0.009 * S,
        charBevel: 0.002 * S,
        charExpand: 0.011 * S,
        rRoll: 0.034 * S,
        rRod: 0.014 * S,
        rollLen: 0.348 * S,
        rWax: 0.030 * S,
        rCompass: 0.043 * S,
        rCoin: 0.020 * S,
        daggerLen: 0.145 * S
    });

    const matParchment = makeMat('mat_map_parchment', 'cloth_accent', {
        color: pal.parchment, roughness: 0.84, metalness: 0.0,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCharred = makeMat('mat_map_charred', 'stone_mineral', {
        color: '#261E1A', roughness: 0.92, metalness: 0.02, microKind: 'bark'
    });
    const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_scroll_leather', 'secondary_trim', {
        color: '#5A3A22', roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matHardware = makeMat('mat_map_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_dagger_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWax = makeMat('mat_wax_seal', 'primary_surface', {
        color: accentHex, roughness: 0.24, metalness: 0.04
    });
    const matRibbon = makeMat('mat_wax_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
        color: '#3B231A', roughness: 0.78, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: '#8A3B12', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCartography = makeCanvasDecal('mat_map_cartography', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.12, w * 0.5, h * 0.5, w * 0.62);
        grad.addColorStop(0, '#F3DFB4');
        grad.addColorStop(0.72, '#D7B479');
        grad.addColorStop(0.92, '#7D512C');
        grad.addColorStop(1, '#2D1D14');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(72, 44, 24, 0.28)';
        ctx.lineWidth = 2;
        for (let i = 1; i <= 5; i++) {
            ctx.beginPath();
            ctx.moveTo(0, (h * i) / 6);
            ctx.lineTo(w, (h * i) / 6);
            ctx.stroke();
        }
        for (let i = 1; i <= 7; i++) {
            ctx.beginPath();
            ctx.moveTo((w * i) / 8, 0);
            ctx.lineTo((w * i) / 8, h);
            ctx.stroke();
        }

        ctx.strokeStyle = '#5B3920';
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, w - 56, h - 56);

        ctx.fillStyle = '#C8A46B';
        ctx.strokeStyle = '#4A2C16';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.56);
        ctx.bezierCurveTo(w * 0.22, h * 0.30, w * 0.42, h * 0.22, w * 0.56, h * 0.28);
        ctx.bezierCurveTo(w * 0.74, h * 0.24, w * 0.80, h * 0.48, w * 0.72, h * 0.66);
        ctx.bezierCurveTo(w * 0.60, h * 0.78, w * 0.34, h * 0.76, w * 0.24, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(74, 44, 22, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(w * 0.52, h * 0.50, w * 0.20, h * 0.16, -0.15, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#6E4B2E';
        for (const [mx, my, ms] of [[0.38, 0.42, 22], [0.44, 0.38, 28], [0.50, 0.43, 20]]) {
            ctx.beginPath();
            ctx.moveTo(w * mx - ms, h * my + ms * 0.6);
            ctx.lineTo(w * mx, h * my - ms * 0.7);
            ctx.lineTo(w * mx + ms, h * my + ms * 0.6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }

        ctx.strokeStyle = '#B8252E';
        ctx.lineWidth = 6;
        ctx.setLineDash([12, 10]);
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.72);
        ctx.quadraticCurveTo(w * 0.36, h * 0.62, w * 0.48, h * 0.56);
        ctx.quadraticCurveTo(w * 0.58, h * 0.50, w * 0.62, h * 0.42);
        ctx.stroke();
        ctx.setLineDash([]);

        const xCx = w * 0.63;
        const xCy = h * 0.41;
        ctx.strokeStyle = '#C92A35';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(xCx - 22, xCy - 22);
        ctx.lineTo(xCx + 22, xCy + 22);
        ctx.moveTo(xCx + 22, xCy - 22);
        ctx.lineTo(xCx - 22, xCy + 22);
        ctx.stroke();

        const crX = w * 0.80;
        const crY = h * 0.24;
        ctx.strokeStyle = '#3B2414';
        ctx.fillStyle = '#3B2414';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(crX, crY, 28, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.moveTo(crX + Math.cos(a) * 34, crY + Math.sin(a) * 34);
            ctx.lineTo(crX + Math.cos(a + 0.5) * 9, crY + Math.sin(a + 0.5) * 9);
            ctx.lineTo(crX + Math.cos(a - 0.5) * 9, crY + Math.sin(a - 0.5) * 9);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#4A2C16';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('SKULL COVE', w * 0.46, h * 0.18, w * 0.44);
        ctx.font = 'italic 20px serif';
        ctx.fillText('X MARKS THE GOLD', w * 0.50, h * 0.86, w * 0.52);
    }, {
        width: 512, height: 384, roughness: 0.82, metalness: 0.0, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });

    const matWaxDecal = makeCanvasDecal('mat_wax_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#9E222E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C16B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx, cy + r * 0.48);
        ctx.moveTo(cx - r * 0.34, cy - r * 0.14);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.14);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.12, r * 0.38, 0.25 * Math.PI, 0.75 * Math.PI);
        ctx.stroke();
    }, { size: 256, roughness: 0.22, metalness: 0.08, clipCircle: true, transparent: true });

    const matCompassDial = makeCanvasDecal('mat_compass_dial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FBF0D9';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 16; i++) {
            const a = (i * Math.PI) / 8;
            const r0 = i % 4 === 0 ? r * 0.68 : r * 0.78;
            ctx.lineWidth = i % 4 === 0 ? 5 : 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
            ctx.stroke();
        }
        ctx.fillStyle = '#C92A35';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - r * 0.50, 36);
        ctx.fillStyle = '#2B2016';
        ctx.font = 'bold 26px serif';
        ctx.fillText('S', cx, cy + r * 0.52, 32);
        ctx.fillText('E', cx + r * 0.52, cy, 32);
        ctx.fillText('W', cx - r * 0.52, cy, 32);
    }, {
        size: 256, roughness: 0.34, metalness: 0.05, clipCircle: true, transparent: true,
        emissive: '#000000', emissiveIntensity: 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const waxC = rHex(applied.accentColor, p.wax);
        const glowC = rHex(applied.accentColor, p.inkGlow);
        if (matByName.mat_map_parchment) matByName.mat_map_parchment.color.set(p.parchment);
        if (matByName.mat_map_hardware) matByName.mat_map_hardware.color.set(p.hardware);
        if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(waxC);
        if (matByName.mat_wax_ribbon) matByName.mat_wax_ribbon.color.set(p.ribbon);
        if (matByName.mat_ember_glow) {
            setDayEmissive(matByName.mat_ember_glow, '#8A3B12', 0.12);
            setNightEmissive(matByName.mat_ember_glow, glowC, 1.45);
        }
        if (matByName.mat_map_cartography) {
            setDayEmissive(matByName.mat_map_cartography, '#000000', 0.0);
            setNightEmissive(matByName.mat_map_cartography, glowC, 0.42);
        }
        if (matByName.mat_compass_dial) {
            setDayEmissive(matByName.mat_compass_dial, '#000000', 0.0);
            setNightEmissive(matByName.mat_compass_dial, glowC, 0.55);
        }
    });

    const buildBurnedPolygon = (hw, hd) => {
        const pts = [];
        const segX = 14;
        for (let i = 0; i <= segX; i++) {
            const u = -1 + (2 * i) / segX;
            const x = u * hw;
            let bite = 0;
            if (Math.abs(u - 0.26) < 0.20) bite = 0.022 * S * Math.cos(((u - 0.26) / 0.20) * Math.PI * 0.5);
            if (Math.abs(u + 0.54) < 0.18) bite = Math.max(bite, 0.026 * S * Math.cos(((u + 0.54) / 0.18) * Math.PI * 0.5));
            const wave = Math.sin(u * 9.0) * 0.004 * S;
            pts.push([x, -hd + bite + wave]);
        }
        for (let i = 1; i < 4; i++) {
            const v = -1 + (2 * i) / 4;
            pts.push([hw + Math.sin(v * 3.1) * 0.003 * S, v * hd]);
        }
        for (let i = segX; i >= 0; i--) {
            const u = -1 + (2 * i) / segX;
            const x = u * hw;
            let bite = 0;
            if (Math.abs(u + 0.18) < 0.22) bite = 0.028 * S * Math.cos(((u + 0.18) / 0.22) * Math.PI * 0.5);
            if (Math.abs(u - 0.62) < 0.16) bite = Math.max(bite, 0.020 * S * Math.cos(((u - 0.62) / 0.16) * Math.PI * 0.5));
            const wave = Math.cos(u * 10.5) * 0.004 * S;
            pts.push([x, hd - bite + wave]);
        }
        for (let i = 3; i >= 1; i--) {
            const v = -1 + (2 * i) / 4;
            pts.push([-hw - Math.sin(v * 3.1) * 0.003 * S, v * hd]);
        }
        return pts;
    };

    const charPts = buildBurnedPolygon(L.halfW + 0.006 * S, L.halfD + L.charExpand);
    const charGeo = makeBeveledExtrude(charPts, L.charThick, L.charBevel, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 });
    const charMesh = makeMesh('map_charred_edge_layer', charGeo, matCharred);
    charMesh.position.y = L.sheetY - 0.0035 * S;
    animGroup.add(markNamedPart(charMesh));
    charGeo.dispose();

    const parchPts = buildBurnedPolygon(L.halfW, L.halfD);
    const parchGeo = makeBeveledExtrude(parchPts, L.sheetThick, L.sheetBevel, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 });
    parchGeo.computeBoundingBox();
    const parchMesh = makeMesh('map_parchment_body', parchGeo, matParchment);
    parchMesh.position.y = L.sheetY + 0.002 * S;
    animGroup.add(markNamedPart(parchMesh));
    const sheetTopY = parchMesh.position.y + (parchGeo.boundingBox ? parchGeo.boundingBox.max.y : L.sheetThick * 0.5 + L.sheetBevel);
    parchGeo.dispose();

    mountSurfaceDecal('map_cartography_decal', parchMesh, matCartography, [L.halfW * 1.72, L.halfD * 1.54], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const halfRoll = L.rollLen * 0.5;
    const rollProfile = [
        [0, -halfRoll], [L.rRoll * 0.72, -halfRoll], [L.rRoll * 0.94, -halfRoll + 0.008 * S],
        [L.rRoll, -halfRoll + 0.022 * S], [L.rRoll * 0.97, 0], [L.rRoll, halfRoll - 0.022 * S],
        [L.rRoll * 0.94, halfRoll - 0.008 * S], [L.rRoll * 0.72, halfRoll], [0, halfRoll]
    ];
    const rodHalf = halfRoll + 0.030 * S;
    const rodProfile = [
        [0, -rodHalf], [L.rRod, -rodHalf], [L.rRod, rodHalf], [0, rodHalf]
    ];
    const finialProfile = [
        [0, 0], [L.rRod * 1.25, 0], [L.rRod * 1.48, 0.010 * S],
        [L.rRod * 1.05, 0.022 * S], [L.rRod * 1.38, 0.034 * S],
        [L.rRod * 0.65, 0.048 * S], [0, 0.052 * S]
    ];
    const strapBandProfile = [
        [L.rRoll * 0.96, -0.012 * S], [L.rRoll * 1.07, -0.011 * S],
        [L.rRoll * 1.07, 0.011 * S], [L.rRoll * 0.96, 0.012 * S]
    ];

    const rollGeo = makeLatheProfile(rollProfile, 18);
    const rodGeo = makeLatheProfile(rodProfile, 12);
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialProfile, 14));
    const strapBandGeo = makeLatheProfile(strapBandProfile, 16);

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const rx = sgn * (L.halfW + L.rRoll * 0.34);
        const roll = makeMesh(`map_scroll_roll_${side}`, rollGeo, matParchment);
        roll.position.set(rx, L.rRoll, 0);
        roll.rotation.x = Math.PI * 0.5;
        animGroup.add(markNamedPart(roll));

        const rod = makeMesh(`scroll_rod_${side}`, rodGeo, matWood);
        rod.position.set(rx, L.rRoll, 0);
        rod.rotation.x = Math.PI * 0.5;
        animGroup.add(rod);

        for (const [endTag, endSgn] of [['front', 1], ['back', -1]]) {
            const fin = makeMesh(`scroll_finial_${side}_${endTag}`, finialGeo, matHardware);
            fin.position.set(rx, L.rRoll, endSgn * (rodHalf - 0.006 * S));
            fin.rotation.x = endSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(fin);
        }

        const band = makeMesh(`scroll_strap_${side}`, strapBandGeo, matLeather);
        band.position.set(rx, L.rRoll, (side === 'l' ? -0.068 : 0.068) * S);
        band.rotation.x = Math.PI * 0.5;
        animGroup.add(band);
    }
    rollGeo.dispose();
    rodGeo.dispose();
    finialGeo.dispose();
    strapBandGeo.dispose();

    const waxX = L.halfW * 0.56;
    const waxZ = L.halfD * 0.44;
    const waxGeo = makeLatheProfile([
        [0, 0], [L.rWax * 1.04, 0], [L.rWax * 1.08, 0.005 * S],
        [L.rWax * 0.92, 0.011 * S], [L.rWax * 0.78, 0.013 * S],
        [L.rWax * 0.72, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const waxMesh = makeMesh('map_wax_seal_base', waxGeo, matWax);
    waxMesh.position.set(waxX, sheetTopY - 0.002 * S, waxZ);
    animGroup.add(markNamedPart(waxMesh));
    waxGeo.dispose();

    mountSurfaceDecal('map_wax_seal_decal', waxMesh, matWaxDecal, [L.rWax * 1.48, L.rWax * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: animGroup
    });

    const ribAGeo = makeRoundedBox(0.018 * S, 0.005 * S, 0.062 * S, 0.002 * S, 1, 2.2);
    const ribA = makeMesh('map_wax_ribbon_a', ribAGeo, matRibbon);
    ribA.position.set(waxX - 0.012 * S, sheetTopY + 0.001 * S, waxZ + 0.024 * S);
    ribA.rotation.y = -0.32;
    animGroup.add(ribA);
    const ribB = makeMesh('map_wax_ribbon_b', ribAGeo, matRibbon);
    ribB.position.set(waxX + 0.014 * S, sheetTopY + 0.001 * S, waxZ + 0.022 * S);
    ribB.rotation.y = 0.28;
    animGroup.add(ribB);
    ribAGeo.dispose();

    const emberGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.1, scaleY: 0.65, seed: 17 });
    const emberCoords = [
        [-L.halfW * 0.54, L.halfD - 0.020 * S],
        [L.halfW * 0.26, L.halfD - 0.016 * S],
        [-L.halfW * 0.18, -L.halfD + 0.022 * S],
        [L.halfW * 0.62, -L.halfD + 0.014 * S]
    ];
    for (let i = 0; i < emberCoords.length; i++) {
        const [ex, ez] = emberCoords[i];
        const em = makeMesh(`map_ember_fleck_${i + 1}`, emberGeo, matEmber, false);
        em.position.set(ex, L.sheetY + 0.002 * S, ez);
        em.rotation.y = rand() * Math.PI;
        animGroup.add(em);
    }
    emberGeo.dispose();

    if (hasNavigatorTools) {
        const compX = -L.halfW * 0.56;
        const compZ = L.halfD * 0.40;
        const compH = 0.022 * S;
        const compGroup = K.makeGroup('brass_pocket_compass');
        compGroup.position.set(compX, sheetTopY - 0.002 * S, compZ);
        compGroup.rotation.y = 0.34;
        animGroup.add(compGroup);

        const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCompass * 0.90, 0], [L.rCompass, compH * 0.48],
            [L.rCompass * 0.96, compH], [L.rCompass * 0.80, compH],
            [L.rCompass * 0.78, compH * 0.68], [0, compH * 0.68]
        ], 18));
        const caseMesh = makeMesh('compass_brass_housing', caseGeo, matHardware);
        compGroup.add(markNamedPart(caseMesh));
        caseGeo.dispose();

        const dialDiscGeo = makeLatheProfile([
            [0, compH * 0.68], [L.rCompass * 0.78, compH * 0.68],
            [L.rCompass * 0.78, compH * 0.74], [0, compH * 0.74]
        ], 16);
        const dialBase = makeMesh('compass_dial_plate', dialDiscGeo, matParchment, false);
        compGroup.add(dialBase);
        dialDiscGeo.dispose();

        mountSurfaceDecal('compass_dial_decal', dialBase, matCompassDial, [L.rCompass * 1.44, L.rCompass * 1.44], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003, parent: compGroup
        });

        const needleGeo = makeRoundedBox(0.006 * S, 0.003 * S, L.rCompass * 1.18, 0.0012 * S, 1, 2.2);
        const needle = makeMesh('compass_needle', needleGeo, matWax, false);
        needle.position.set(0, compH * 0.84, 0);
        needle.rotation.y = -0.45;
        compGroup.add(needle);
        needleGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, compH * 0.96], [L.rCompass * 0.80, compH * 0.96],
            [L.rCompass * 0.56, compH * 1.12], [0, compH * 1.18]
        ], 16);
        compGroup.add(makeMesh('compass_glass_dome', lensGeo, matGlass, false));
        lensGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.009 * S, 0.012 * S], [0.006 * S, 0.016 * S], [0, 0.016 * S]
        ], 10);
        const crown = makeMesh('compass_winding_crown', crownGeo, matHardware);
        crown.position.set(0, compH * 0.50, L.rCompass - 0.002 * S);
        crown.rotation.x = Math.PI * 0.5;
        compGroup.add(crown);
        crownGeo.dispose();

        const bailPts = [];
        for (let k = 0; k <= 8; k++) {
            const a = -Math.PI * 0.75 + (k / 8) * Math.PI * 1.5;
            bailPts.push([Math.sin(a) * 0.015 * S, compH * 0.50, L.rCompass + 0.016 * S + Math.cos(a) * 0.012 * S]);
        }
        const bailGeo = makeTaperedTube(bailPts, 0.003 * S, 10, 6);
        compGroup.add(makeMesh('compass_bail_loop', bailGeo, matHardware));
        bailGeo.dispose();

        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoin, 0], [L.rCoin, 0.006 * S],
            [L.rCoin * 0.82, 0.006 * S], [L.rCoin * 0.80, 0.0045 * S], [0, 0.0045 * S]
        ], 14));
        const coinBaseX = L.halfW * 0.58;
        const coinBaseZ = -L.halfD * 0.44;
        for (const [ci, dx, dy, dz, rz] of [
            [1, 0, 0, 0, 0],
            [2, 0.006 * S, 0.0055 * S, -0.004 * S, 0.04],
            [3, -0.022 * S, 0, 0.016 * S, -0.03]
        ]) {
            const coin = makeMesh(`gold_doubloon_${ci}`, coinGeo, matHardware);
            coin.position.set(coinBaseX + dx, sheetTopY - 0.0015 * S + dy, coinBaseZ + dz);
            coin.rotation.set(0, rand() * Math.PI, rz);
            animGroup.add(coin);
        }
        coinGeo.dispose();
    }

    if (hasDaggerPin) {
        const pinX = -L.halfW * 0.14;
        const pinZ = -L.halfD * 0.22;
        const daggerGroup = K.makeGroup('map_dagger_pin');
        daggerGroup.position.set(pinX, sheetTopY - 0.008 * S, pinZ);
        daggerGroup.rotation.set(0.22, -0.35, -0.18);
        animGroup.add(daggerGroup);

        const bladeGeo = makeDiamondBlade(L.daggerLen * 0.54, 0.014 * S, 0.020 * S, 0.006 * S, 0.32);
        const blade = makeMesh('dagger_pin_blade', bladeGeo, matSteel);
        blade.rotation.z = Math.PI;
        blade.position.y = L.daggerLen * 0.54;
        daggerGroup.add(markNamedPart(blade));
        bladeGeo.dispose();

        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.020 * S, 0.005 * S, 2, 2.4));
        const guard = makeMesh('dagger_pin_guard', guardGeo, matHardware);
        guard.position.y = L.daggerLen * 0.55;
        daggerGroup.add(guard);
        guardGeo.dispose();

        const gripGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.012 * S, 0.026 * S],
            [0.010 * S, 0.052 * S], [0.013 * S, 0.064 * S], [0, 0.064 * S]
        ], 12);
        const grip = makeMesh('dagger_pin_grip', gripGeo, matLeather);
        grip.position.y = L.daggerLen * 0.59;
        daggerGroup.add(grip);
        gripGeo.dispose();

        const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.018 * S, 0.012 * S],
            [0.014 * S, 0.024 * S], [0, 0.028 * S]
        ], 12));
        const pommel = makeMesh('dagger_pin_pommel', pommelGeo, matHardware);
        pommel.position.y = L.daggerLen * 0.59 + 0.060 * S;
        daggerGroup.add(pommel);
        pommelGeo.dispose();

        const cordPts = [
            [-L.halfW * 0.96, L.rRoll * 1.15, -L.halfD * 0.62],
            [-L.halfW * 0.68, sheetTopY + 0.014 * S, -L.halfD * 0.58],
            [-L.halfW * 0.36, sheetTopY + 0.006 * S, -L.halfD * 0.42],
            [pinX - 0.008 * S, sheetTopY + 0.004 * S, pinZ - 0.006 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 12, 6, { profile: 'round' });
        animGroup.add(makeMesh('map_leather_tie_cord', cordGeo, matLeather));
        cordGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.rRoll, 0], [0, 0, 0], { provides: 'pickup' });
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