// Asset: treasure_map_scroll | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Partially unrolled cartographer's treasure map scroll with turned brass finials, oak cradle, wax seal & pocket compass.
export const meta = {
    id: 'treasure_map_scroll',
    name: 'Treasure Map Scroll',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_item', 'readable_map'],
    sceneTags: ['map', 'scroll', 'treasure', 'pirate', 'loot', 'pickup', 'cartography', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        theme: { type: 'select', group: 'style', default: 'pirate', options: ['pirate', 'arcane', 'royal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        unrollSpan: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        hasScrollStand: { type: 'boolean', group: 'structure', default: true },
        hasWaxSealAndCompass: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pirate Treasure Map',
            values: { theme: 'pirate', accentColor: '', unrollSpan: 0.34, hasScrollStand: true, hasWaxSealAndCompass: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Folded Scroll',
            values: { theme: 'pirate', accentColor: '', unrollSpan: 0.24, hasScrollStand: false, hasWaxSealAndCompass: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Royal Cartographer Folio',
            values: { theme: 'royal', accentColor: '', unrollSpan: 0.44, hasScrollStand: true, hasWaxSealAndCompass: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Arcane Star Chart',
            values: { theme: 'arcane', accentColor: '#00E5FF', unrollSpan: 0.36, hasScrollStand: true, hasWaxSealAndCompass: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tabletop Unrolled Chart',
            values: { theme: 'royal', accentColor: '#FF9E2C', unrollSpan: 0.40, hasScrollStand: false, hasWaxSealAndCompass: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'brass_cartographer_compass', 'stylized_treasure_chest', 'captain_spyglass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const theme = pick(options.theme, ['pirate', 'arcane', 'royal'], 'pirate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const unrollSpan = clamp(options.unrollSpan, 0.24, 0.44, 0.34);
    const hasScrollStand = options.hasScrollStand !== undefined ? Boolean(options.hasScrollStand) : true;
    const hasWaxSealAndCompass = options.hasWaxSealAndCompass !== undefined ? Boolean(options.hasWaxSealAndCompass) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ theme, accentColor, unrollSpan, hasScrollStand, hasWaxSealAndCompass, nightMode, scale: S });

    const rarityMap = { pirate: 'rare', arcane: 'epic', royal: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[theme] || 'rare'
    });

    const PALETTES = {
        pirate: {
            parchment: '#F1E1BE',
            parchmentEdge: '#D2BA8E',
            wood: '#8F5B32',
            woodDark: '#5C381C',
            brass: '#D4A24C',
            wax: '#C93B4B',
            ribbon: '#A82938',
            glow: '#FF9E2C',
            ink: '#3C2716',
            route: '#C93B4B',
            sea: '#B8C9C4'
        },
        arcane: {
            parchment: '#EDE8DC',
            parchmentEdge: '#C7C0B0',
            wood: '#5A4A66',
            woodDark: '#382C42',
            brass: '#B8C4D0',
            wax: '#4A3FD6',
            ribbon: '#363096',
            glow: '#00E5FF',
            ink: '#242947',
            route: '#3B6FD6',
            sea: '#B8C6DC'
        },
        royal: {
            parchment: '#FAF0D7',
            parchmentEdge: '#DBC89E',
            wood: '#7A3E26',
            woodDark: '#4D2315',
            brass: '#E2B452',
            wax: '#B8283A',
            ribbon: '#2F5FA8',
            glow: '#FFB833',
            ink: '#362318',
            route: '#B8283A',
            sea: '#C5D2D8'
        }
    };
    const pal = PALETTES[theme] || PALETTES.pirate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const waxHex = resolveHex(accentColor, pal.wax);

    const rRollCalc = (0.036 + (0.44 - unrollSpan) * 0.055) * S;
    const sheetTCalc = 0.012 * S;
    const rollYCalc = -rRollCalc + sheetTCalc * 0.5 + 0.003 * S;
    const tiltRadCalc = hasScrollStand ? 0.38 : 0.0;
    const cosT = Math.cos(tiltRadCalc);
    const sinT = Math.sin(tiltRadCalc);
    const halfDCalc = unrollSpan * 0.5 * S;
    const frontYRot = rollYCalc * cosT - halfDCalc * sinT;
    const frontZRot = rollYCalc * sinT + halfDCalc * cosT;
    const rearYRot = rollYCalc * cosT + halfDCalc * sinT;
    const rearZRot = rollYCalc * sinT - halfDCalc * cosT;
    const baseLiftY = hasScrollStand ? ((0.042 * S + rRollCalc) - frontYRot) : -(rollYCalc - rRollCalc);

    const L = strictLayout({
        S,
        scrollW: 0.42 * S,
        sheetD: unrollSpan * S,
        halfD: halfDCalc,
        sheetT: sheetTCalc,
        rRoll: rRollCalc,
        rollY: rollYCalc,
        rodLen: 0.55 * S,
        rRod: 0.014 * S,
        rFinial: 0.025 * S,
        rCompass: 0.040 * S,
        hCompass: 0.016 * S,
        rWax: 0.028 * S,
        pinX: 0.068 * S,
        pinZ: -0.024 * S,
        tiltRad: tiltRadCalc,
        scrollLiftY: baseLiftY,
        frontCenterY: baseLiftY + frontYRot,
        frontCenterZ: frontZRot,
        rearCenterY: baseLiftY + rearYRot,
        rearCenterZ: rearZRot,
        standHalfW: 0.142 * S,
        standFootW: 0.036 * S,
        standFootH: 0.028 * S,
        standDepth: (frontZRot - rearZRot) + 0.088 * S,
        centerY: baseLiftY + (hasScrollStand ? 0.05 * S : 0.02 * S)
    });

    const matParchment = makeMat('mat_scroll_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matParchmentEdge = makeMat('mat_scroll_edge', 'secondary_trim', {
        color: pal.parchmentEdge, roughness: 0.88, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_scroll_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_scroll_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_scroll_wax', 'secondary_trim', {
        color: waxHex, roughness: 0.34, metalness: 0.04, aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_scroll_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.62, metalness: 0.04, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matRuneGlow = makeMat('mat_scroll_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMapDecal = makeCanvasDecal('mat_scroll_map_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.parchment;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 2.5;
        ctx.strokeRect(28, 28, w - 56, h - 56);

        ctx.strokeStyle = pal.sea;
        ctx.lineWidth = 3;
        for (let r = 0; r < 5; r++) {
            const wy = 75 + r * 88;
            for (let c = 0; c < 4; c++) {
                const wx = 55 + c * 115 + (r % 2) * 32;
                ctx.beginPath();
                ctx.arc(wx, wy, 14, Math.PI * 1.15, Math.PI * 1.85);
                ctx.arc(wx + 24, wy, 14, Math.PI * 1.15, Math.PI * 1.85);
                ctx.stroke();
            }
        }

        ctx.fillStyle = '#E4CFA2';
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(120, 320);
        ctx.bezierCurveTo(95, 220, 150, 125, 255, 118);
        ctx.bezierCurveTo(355, 112, 415, 185, 395, 285);
        ctx.bezierCurveTo(378, 355, 295, 385, 215, 372);
        ctx.bezierCurveTo(165, 364, 132, 355, 120, 320);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 3.5;
        for (const [mx, my, mh] of [[195, 210, 34], [225, 198, 42], [255, 215, 30], [295, 280, 26]]) {
            ctx.beginPath();
            ctx.moveTo(mx - 22, my);
            ctx.lineTo(mx, my - mh);
            ctx.lineTo(mx + 22, my);
            ctx.stroke();
        }

        ctx.strokeStyle = pal.route;
        ctx.lineWidth = 6;
        ctx.setLineDash([12, 10]);
        ctx.beginPath();
        ctx.moveTo(138, 330);
        ctx.quadraticCurveTo(210, 315, 245, 265);
        ctx.quadraticCurveTo(275, 220, 336, 214);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = pal.route;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(322, 196);
        ctx.lineTo(356, 230);
        ctx.moveTo(356, 196);
        ctx.lineTo(322, 230);
        ctx.stroke();

        const cx = 102, cy = 112;
        ctx.strokeStyle = pal.ink;
        ctx.fillStyle = pal.ink;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * 32, cy + Math.sin(a) * 32);
            ctx.lineTo(cx + Math.cos(a + 0.35) * 9, cy + Math.sin(a + 0.35) * 9);
            ctx.lineTo(cx + Math.cos(a - 0.35) * 9, cy + Math.sin(a - 0.35) * 9);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('TREASURE ISLE', w * 0.55, 76, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0 });

    const matCompassDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#FBF3DE';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#3A2A1A';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const len = i % 4 === 0 ? 18 : 10;
            ctx.lineWidth = i % 4 === 0 ? 4 : 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r - 10), cy + Math.sin(a) * (r - 10));
            ctx.lineTo(cx + Math.cos(a) * (r - 10 - len), cy + Math.sin(a) * (r - 10 - len));
            ctx.stroke();
        }

        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.68);
        ctx.lineTo(cx + 12, cy);
        ctx.lineTo(cx - 12, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.68);
        ctx.lineTo(cx + 12, cy);
        ctx.lineTo(cx - 12, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.05, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.theme] || PALETTES.pirate;
        const gHex = rHex(applied.accentColor, p.glow);
        const wHex = rHex(applied.accentColor, p.wax);
        if (matByName.mat_scroll_parchment) matByName.mat_scroll_parchment.color.set(p.parchment);
        if (matByName.mat_scroll_edge) matByName.mat_scroll_edge.color.set(p.parchmentEdge);
        if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
        if (matByName.mat_scroll_wood_dark) matByName.mat_scroll_wood_dark.color.set(p.woodDark);
        if (matByName.mat_scroll_brass) matByName.mat_scroll_brass.color.set(p.brass);
        if (matByName.mat_scroll_wax) matByName.mat_scroll_wax.color.set(wHex);
        if (matByName.mat_scroll_ribbon) matByName.mat_scroll_ribbon.color.set(p.ribbon);
        if (matByName.mat_scroll_rune_glow) {
            matByName.mat_scroll_rune_glow.color.set(gHex);
            setDayEmissive(matByName.mat_scroll_rune_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_scroll_rune_glow, gHex, 1.45);
        }
    });

    const scrollTiltGroup = makeGroup('scroll_tilt_group');
    animGroup.add(scrollTiltGroup);

    const sheetGeo = makeRoundedBox(L.scrollW, L.sheetT, L.sheetD, 0.004 * S, 2, 2.2);
    const sheetMesh = markNamedPart(makeMesh('scroll_parchment_sheet', sheetGeo, matParchment));
    scrollTiltGroup.add(sheetMesh);
    sheetGeo.dispose();

    mountSurfaceDecal('scroll_map_decal', sheetMesh, matMapDecal, [L.scrollW * 0.88, L.sheetD * 0.86], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: scrollTiltGroup
    });

    const backStrapGeo = makeRoundedBox(0.026 * S, 0.008 * S, L.sheetD * 0.92, 0.003 * S, 2, 2.2);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const strap = makeMesh(`scroll_back_strap_${tag}`, backStrapGeo, matWoodDark);
        strap.position.set(sgn * L.scrollW * 0.28, -L.sheetT * 0.5 - 0.0015 * S, 0);
        scrollTiltGroup.add(strap);
    }
    backStrapGeo.dispose();

    const backBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.010 * S, 0.036 * S, 0.004 * S, 2, 2.3));
    const backBuckle = makeMesh('scroll_back_buckle', backBuckleGeo, matBrass);
    backBuckle.position.set(0, -L.sheetT * 0.5 - 0.002 * S, 0);
    scrollTiltGroup.add(backBuckle);
    backBuckleGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.sheetT + 0.008 * S, 0.022 * S, 0.004 * S, 2, 2.3));
    for (const [zTag, zSgn] of [['f', 1], ['r', -1]]) {
        for (const [xTag, xSgn] of [['l', 1], ['r', -1]]) {
            const clasp = makeMesh(`scroll_edge_clasp_${zTag}${xTag}`, claspGeo, matBrass);
            clasp.position.set(xSgn * (L.scrollW * 0.5 - 0.006 * S), 0, zSgn * (L.halfD * 0.62));
            scrollTiltGroup.add(clasp);
        }
    }
    claspGeo.dispose();

    const halfW = L.scrollW * 0.5;
    const rollGeo = makeLatheProfile([
        [0, -halfW], [L.rRoll * 0.94, -halfW], [L.rRoll, -halfW + 0.012 * S],
        [L.rRoll, halfW - 0.012 * S], [L.rRoll * 0.94, halfW], [0, halfW]
    ], 16);
    rollGeo.rotateZ(-Math.PI * 0.5);

    const spiralGeo = makeLatheProfile([
        [0, 0], [L.rRoll * 0.80, 0], [L.rRoll * 0.76, 0.005 * S], [0, 0.005 * S]
    ], 14);

    const halfRod = L.rodLen * 0.5;
    const rodGeo = makeLatheProfile([
        [0, -halfRod], [L.rRod, -halfRod], [L.rRod, halfRod], [0, halfRod]
    ], 12);
    rodGeo.rotateZ(-Math.PI * 0.5);

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rRod * 1.48, 0], [L.rRod * 1.56, 0.012 * S], [L.rRod * 1.15, 0.022 * S],
        [L.rFinial, 0.042 * S], [L.rFinial * 0.84, 0.062 * S], [L.rRod * 0.72, 0.072 * S], [0, 0.076 * S]
    ], 14));

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));

    for (const [zTag, zSgn] of [['front', 1], ['rear', -1]]) {
        const zPos = zSgn * L.halfD;

        const rollMesh = markNamedPart(makeMesh(`scroll_roll_${zTag}`, rollGeo, matParchment));
        rollMesh.position.set(0, L.rollY, zPos);
        scrollTiltGroup.add(rollMesh);

        const rodMesh = makeMesh(`scroll_rod_${zTag}`, rodGeo, matWood);
        rodMesh.position.set(0, L.rollY, zPos);
        scrollTiltGroup.add(rodMesh);

        for (const [xTag, xSgn] of [['l', 1], ['r', -1]]) {
            const spiral = makeMesh(`scroll_spiral_${zTag}_${xTag}`, spiralGeo, matParchmentEdge);
            spiral.position.set(xSgn * (halfW - 0.001 * S), L.rollY, zPos);
            spiral.rotation.z = xSgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            scrollTiltGroup.add(spiral);

            const finial = makeMesh(`scroll_finial_${zTag}_${xTag}`, finialGeo, matBrass);
            finial.position.set(xSgn * (halfW + 0.014 * S), L.rollY, zPos);
            finial.rotation.z = xSgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            scrollTiltGroup.add(finial);

            const gem = makeMesh(`scroll_finial_gem_${zTag}_${xTag}`, gemGeo, matRuneGlow, false);
            gem.position.set(xSgn * (halfW + 0.092 * S), L.rollY, zPos);
            scrollTiltGroup.add(gem);
        }
    }
    rollGeo.dispose();
    spiralGeo.dispose();
    rodGeo.dispose();
    finialGeo.dispose();
    gemGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', scrollTiltGroup, [L.pinX, L.sheetT * 0.5 + 0.005 * S, L.pinZ], {
        role: 'energy_core',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const pinBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S], [0.015 * S, -0.004 * S], [0.017 * S, 0.005 * S], [0.011 * S, 0.008 * S], [0, 0.006 * S]
    ], 12));
    corePivot.add(makeMesh('waypoint_pin_bezel', pinBezelGeo, matBrass));
    pinBezelGeo.dispose();

    const pinGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
    const pinGem = markNamedPart(makeMesh('waypoint_pin_crystal', pinGemGeo, matRuneGlow, false));
    pinGem.position.set(0, 0.015 * S, 0);
    pinGem.scale.set(0.85, 1.35, 0.85);
    corePivot.add(pinGem);
    pinGemGeo.dispose();

    if (hasWaxSealAndCompass) {
        const waxX = -L.scrollW * 0.31;
        const waxZ = L.halfD * 0.56;
        const waxGeo = makeLatheProfile([
            [0, -0.003 * S], [L.rWax, -0.003 * S], [L.rWax * 1.04, 0.005 * S],
            [L.rWax * 0.88, 0.011 * S], [L.rWax * 0.68, 0.007 * S], [L.rWax * 0.48, 0.010 * S], [0, 0.010 * S]
        ], 14);
        const waxMesh = markNamedPart(makeMesh('scroll_wax_seal', waxGeo, matWax));
        waxMesh.position.set(waxX, L.sheetT * 0.5, waxZ);
        scrollTiltGroup.add(waxMesh);
        waxGeo.dispose();

        const ribbonPtsA = [
            [waxX - 0.004 * S, L.sheetT * 0.5 + 0.003 * S, waxZ + 0.008 * S],
            [waxX - 0.022 * S, L.sheetT * 0.5 + 0.004 * S, L.halfD - 0.012 * S],
            [waxX - 0.032 * S, L.rollY + L.rRoll * 0.72, L.halfD + L.rRoll * 0.74],
            [waxX - 0.038 * S, L.rollY + 0.002 * S, L.halfD + L.rRoll * 0.98]
        ];
        const ribbonPtsB = [
            [waxX + 0.006 * S, L.sheetT * 0.5 + 0.003 * S, waxZ + 0.008 * S],
            [waxX + 0.020 * S, L.sheetT * 0.5 + 0.004 * S, L.halfD - 0.008 * S],
            [waxX + 0.028 * S, L.rollY + L.rRoll * 0.65, L.halfD + L.rRoll * 0.80],
            [waxX + 0.032 * S, L.rollY - 0.006 * S, L.halfD + L.rRoll * 0.96]
        ];
        const ribGeoA = makeTaperedTube(ribbonPtsA, [0.012 * S, 0.013 * S, 0.011 * S, 0.008 * S], 10, 6, {
            profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0]
        });
        const ribGeoB = makeTaperedTube(ribbonPtsB, [0.011 * S, 0.012 * S, 0.010 * S, 0.007 * S], 10, 6, {
            profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0]
        });
        scrollTiltGroup.add(makeMesh('scroll_ribbon_tail_a', ribGeoA, matRibbon));
        scrollTiltGroup.add(makeMesh('scroll_ribbon_tail_b', ribGeoB, matRibbon));
        ribGeoA.dispose();
        ribGeoB.dispose();

        const compX = L.scrollW * 0.30;
        const compZ = L.halfD * 0.52;
        const compBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.003 * S], [L.rCompass * 0.92, -0.003 * S], [L.rCompass, 0.005 * S],
            [L.rCompass, L.hCompass - 0.003 * S], [L.rCompass * 0.88, L.hCompass],
            [L.rCompass * 0.78, L.hCompass - 0.002 * S], [0, L.hCompass - 0.002 * S]
        ], 16));
        const compBody = markNamedPart(makeMesh('pocket_compass_body', compBodyGeo, matBrass));
        compBody.position.set(compX, L.sheetT * 0.5, compZ);
        scrollTiltGroup.add(compBody);
        compBodyGeo.dispose();

        const dialD = L.rCompass * 1.52;
        mountSurfaceDecal('pocket_compass_dial', compBody, matCompassDecal, [dialD, dialD], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0035 * S,
            parent: scrollTiltGroup
        });

        const compGlassGeo = makeLatheProfile([
            [0, L.hCompass + 0.006 * S], [L.rCompass * 0.55, L.hCompass + 0.005 * S],
            [L.rCompass * 0.80, L.hCompass + 0.001 * S], [0, L.hCompass + 0.001 * S]
        ], 14);
        const compGlass = makeMesh('pocket_compass_glass', compGlassGeo, matGlass, false);
        compGlass.position.set(compX, L.sheetT * 0.5, compZ);
        scrollTiltGroup.add(compGlass);
        compGlassGeo.dispose();

        const bowRingGeo = new THREE.TorusGeometry(0.012 * S, 0.003 * S, 6, 12);
        const bowRing = makeMesh('pocket_compass_ring', bowRingGeo, matBrass);
        bowRing.position.set(compX, L.sheetT * 0.5 + L.hCompass * 0.55, compZ - L.rCompass - 0.009 * S);
        bowRing.rotation.x = Math.PI * 0.5;
        scrollTiltGroup.add(bowRing);
        bowRingGeo.dispose();
    }

    scrollTiltGroup.rotation.x = L.tiltRad;
    scrollTiltGroup.position.set(0, L.scrollLiftY, 0);

    if (hasScrollStand) {
        const standMidZ = (L.frontCenterZ + L.rearCenterZ) * 0.5;
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standFootW, L.standFootH, L.standDepth, 0.006 * S, 2, 2.3));
        const frontPostH = Math.max(0.025 * S, (L.frontCenterY - L.rRoll) + 0.016 * S - L.standFootH * 0.5);
        const rearPostH = Math.max(0.045 * S, (L.rearCenterY - L.rRoll) + 0.016 * S - L.standFootH * 0.5);
        const frontPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standFootW * 0.78, frontPostH, 0.030 * S, 0.005 * S, 2, 2.2));
        const rearPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standFootW * 0.78, rearPostH, 0.032 * S, 0.005 * S, 2, 2.2));
        const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standFootW * 0.84, 0.034 * S, 0.016 * S, 0.004 * S, 2, 2.3));
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.022 * S, 0.044 * S, 0.002 * S, 1, 2.2));

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const sx = sgn * L.standHalfW;
            const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(sx, L.standFootH * 0.5, standMidZ);
            animGroup.add(foot);

            const fPost = makeMesh(`stand_front_post_${tag}`, frontPostGeo, matWood);
            fPost.position.set(sx, L.standFootH * 0.5 + frontPostH * 0.5, L.frontCenterZ);
            animGroup.add(fPost);

            const rPost = makeMesh(`stand_rear_post_${tag}`, rearPostGeo, matWood);
            rPost.position.set(sx, L.standFootH * 0.5 + rearPostH * 0.5, L.rearCenterZ);
            animGroup.add(rPost);

            const lip = makeMesh(`stand_front_lip_${tag}`, lipGeo, matBrass);
            lip.position.set(sx, L.frontCenterY - L.rRoll * 0.42, L.frontCenterZ + L.rRoll * 0.84);
            animGroup.add(lip);

            const brace = makeStrutBetween(
                `stand_brace_${tag}`,
                [sx, L.standFootH * 0.75, L.frontCenterZ - 0.01 * S],
                [sx, L.rearCenterY - L.rRoll - 0.012 * S, L.rearCenterZ + 0.008 * S],
                0.009 * S,
                matWoodDark,
                { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
            );
            brace.castShadow = true;

            const brk = makeMesh(`stand_bracket_${tag}`, bracketGeo, matBrass);
            brk.position.set(sx + sgn * (L.standFootW * 0.5 + 0.002 * S), L.standFootH * 0.5, L.rearCenterZ);
            animGroup.add(brk);
        }
        footGeo.dispose();
        frontPostGeo.dispose();
        rearPostGeo.dispose();
        lipGeo.dispose();
        bracketGeo.dispose();

        const stretcherGeo = makeRoundedBox(L.standHalfW * 2.0 - L.standFootW * 0.4, 0.020 * S, 0.026 * S, 0.004 * S, 2, 2.2);
        const stretcher = makeMesh('stand_cross_stretcher', stretcherGeo, matWoodDark);
        stretcher.position.set(0, L.standFootH * 0.65, standMidZ);
        animGroup.add(stretcher);
        stretcherGeo.dispose();

        const rearBarGeo = makeRoundedBox(L.standHalfW * 2.0 - L.standFootW * 0.4, 0.018 * S, 0.020 * S, 0.004 * S, 2, 2.2);
        const rearBar = makeMesh('stand_rear_tie_bar', rearBarGeo, matWood);
        rearBar.position.set(0, L.rearCenterY - L.rRoll - 0.026 * S, L.rearCenterZ);
        animGroup.add(rearBar);
        rearBarGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_map_scroll_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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