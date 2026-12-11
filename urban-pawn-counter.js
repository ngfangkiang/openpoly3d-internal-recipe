// Asset: urban_pawn_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Layout: Stepped vinyl-chibi pawn shop counter with glass curio vitrine, rear service doors, sliding cash drawer, and toggleable security grille.

export const meta = {
    id: 'urban_pawn_counter',
    name: 'Urban Pawn Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_counter', 'display_vitrine', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['pawn_shop', 'counter', 'retail', 'urban', 'display_case', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'metro_steel', 'midnight_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        hasSecurityCage: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Mahogany Pawn', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 1.80, hasSecurityCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Counter', values: { colorway: 'metro_steel', accentColor: '', widthSpan: 1.50, hasSecurityCage: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Fortified Shop', values: { colorway: 'midnight_neon', accentColor: '', widthSpan: 2.10, hasSecurityCage: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Neon', values: { colorway: 'midnight_neon', accentColor: '#FF9E2C', widthSpan: 1.80, hasSecurityCage: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Antique Boutique Desk', values: { colorway: 'mahogany_brass', accentColor: '#00E5FF', widthSpan: 1.95, hasSecurityCage: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pawn_wall_shelving', 'vintage_cash_register', 'neon_pawn_signboard', 'curio_display_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'metro_steel', 'midnight_neon'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const hasSecurityCage = options.hasSecurityCage !== undefined ? Boolean(options.hasSecurityCage) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSecurityCage, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#6E3F24', trim: '#4A2A18', brass: '#D4A24C', iron: '#343A42', velvet: '#8B2635', leather: '#2F463D', gem: '#C93B4B', glow: '#FF9E2C' },
        metro_steel: { wood: '#525B66', trim: '#383F48', brass: '#B8C4D0', iron: '#282D34', velvet: '#274E78', leather: '#3B3F46', gem: '#00B8D4', glow: '#FFF2A6' },
        midnight_neon: { wood: '#35394A', trim: '#232634', brass: '#D4A24C', iron: '#1E222B', velvet: '#5A295E', leather: '#243547', gem: '#FF3B6B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalW = widthSpan * S;
    const vitrineW = totalW * 0.60;
    const rightW = totalW - vitrineW;
    const splitX = -totalW * 0.5 + vitrineW;

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45),
        counterW: totalW,
        counterD: 0.76 * S,
        toeH: 0.08 * S,
        lowerCabTopY: 0.56 * S,
        vitrineTopY: 0.98 * S,
        deskH: 0.84 * S,
        topThick: 0.052 * S,
        vitrineW,
        rightW,
        splitX,
        vitrineCenterX: -totalW * 0.5 + vitrineW * 0.5,
        rightCenterX: splitX + rightW * 0.5,
        drawerW: Math.max(0.42 * S, rightW - 0.16 * S),
        drawerH: 0.13 * S,
        drawerD: 0.52 * S,
        drawerStroke: 0.30 * S,
        cageTopY: 1.56 * S,
        hasSecurityCage
    });

    const matWood = makeMat('mat_pawn_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTrim = makeMat('mat_pawn_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.06 });
    const matBrass = makeMat('mat_pawn_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_pawn_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matVelvet = makeMat('mat_pawn_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_pawn_leather', 'secondary_trim', { color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matGem = makeMat('mat_pawn_gem', 'primary_surface', { color: pal.gem, roughness: 0.12, metalness: 0.24 });
    const matGlass = makeMat('mat_pawn_glass', 'glass_clear', {
        color: '#A8DCF5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pawn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('decal_pawn_front_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1E1A18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        const cx = 86, cy = h * 0.52;
        ctx.fillStyle = '#D4A24C';
        for (const [ox, oy] of [[0, -24], [-22, 16], [22, 16]]) {
            ctx.beginPath();
            ctx.arc(cx + ox, cy + oy, 17, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFF2C2';
            ctx.beginPath();
            ctx.arc(cx + ox - 5, cy + oy - 5, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#D4A24C';
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PAWN & LOAN', 148, h * 0.38, w - 180);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('BUY • SELL • TRADE • CASH', 148, h * 0.68, w - 180);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.20, transparent: false });

    const matRegisterDecal = makeCanvasDecal('decal_register_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1F18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#264D3E';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#4FFFB0';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('$145.00', w - 18, h * 0.54, w - 32);
    }, {
        width: 256, height: 128, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: '#34E89E', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#34E89E', dayEmissiveIntensity: 0.35,
        nightEmissive: '#34E89E', nightEmissiveIntensity: 1.15
    });

    const matCageSignDecal = makeCanvasDecal('decal_cage_header_sign', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('★ PAWN • CASH LOANS ★', w * 0.5, h * 0.52, w - 44);
    }, {
        width: 512, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matIntercomDecal = makeCanvasDecal('decal_intercom_grille', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#111419';
        for (let ring = 1; ring <= 3; ring++) {
            const rr = ring * (r * 0.24);
            const cnt = ring * 6;
            for (let i = 0; i < cnt; i++) {
                const a = (i / cnt) * Math.PI * 2;
                ctx.beginPath();
                ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 7, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.45, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pawn_wood) matByName.mat_pawn_wood.color.set(p.wood);
        if (matByName.mat_pawn_trim) matByName.mat_pawn_trim.color.set(p.trim);
        if (matByName.mat_pawn_brass) matByName.mat_pawn_brass.color.set(p.brass);
        if (matByName.mat_pawn_iron) matByName.mat_pawn_iron.color.set(p.iron);
        if (matByName.mat_pawn_velvet) matByName.mat_pawn_velvet.color.set(p.velvet);
        if (matByName.mat_pawn_leather) matByName.mat_pawn_leather.color.set(p.leather);
        if (matByName.mat_pawn_gem) matByName.mat_pawn_gem.color.set(p.gem);
        if (matByName.mat_pawn_glow) {
            matByName.mat_pawn_glow.color.set(g);
            setDayEmissive(matByName.mat_pawn_glow, g, 0.28);
            setNightEmissive(matByName.mat_pawn_glow, g, 1.55);
        }
        if (matByName.decal_cage_header_sign) {
            setDayEmissive(matByName.decal_cage_header_sign, g, 0.25);
            setNightEmissive(matByName.decal_cage_header_sign, g, 1.25);
        }
    });

    // 1. Recessed Toe-Kick Plinth & Brass Corner Kickplates
    const toeKick = markNamedPart(makeMesh('counter_toe_kick', makeRoundedBox(L.counterW - 0.08 * S, L.toeH, L.counterD - 0.08 * S, 0.010 * S, 2, L.smooth), matTrim));
    toeKick.position.set(0, L.toeH * 0.5, 0);
    const frontKickRail = makeMesh('counter_front_kickplate', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.10 * S, L.toeH * 0.62, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
    frontKickRail.position.set(0, L.toeH * 0.42, (L.counterD - 0.08 * S) * 0.5 + 0.004 * S);
    animGroup.add(toeKick, frontKickRail);

    // 2. Left/Center Lower Display Cabinet (True Recessed Rear Cavity for Outward Doors)
    const lowerH = L.lowerCabTopY - L.toeH;
    const lowerMidY = L.toeH + lowerH * 0.5;
    const vitrineCab = markNamedPart(makeMesh(
        'vitrine_lower_cabinet',
        makeRecessedPanel(L.vitrineW - 0.012 * S, lowerH, L.counterD, 0.055 * S, L.counterD * 0.62, 0.010 * S, { face: '-z' }),
        matWood
    ));
    vitrineCab.position.set(L.vitrineCenterX, lowerMidY, 0);
    const rearInnerShelf = makeMesh('vitrine_rear_shelf', makeRoundedBox(L.vitrineW - 0.13 * S, 0.024 * S, L.counterD * 0.52, 0.006 * S, 1, 2.5), matTrim);
    rearInnerShelf.position.set(L.vitrineCenterX, lowerMidY, -L.counterD * 0.14);
    animGroup.add(vitrineCab, rearInnerShelf);

    // Front Wainscoting Panels (Left/Center + Right)
    const wainPanelW = (L.vitrineW - 0.14 * S) * 0.48;
    const wainPanelH = lowerH - 0.09 * S;
    let frontWainCenterHost = null;
    for (let i = 0; i < 2; i++) {
        const px = -L.counterW * 0.5 + 0.06 * S + wainPanelW * 0.5 + i * (wainPanelW + 0.04 * S);
        const pMesh = makeMesh(
            `front_wainscot_${i}`,
            makeRecessedPanel(wainPanelW, wainPanelH, 0.028 * S, 0.030 * S, 0.012 * S, 0.006 * S, { face: '+z' }),
            matWood
        );
        pMesh.position.set(px, lowerMidY, L.counterD * 0.5 + 0.004 * S);
        animGroup.add(pMesh);
        if (i === 0) frontWainCenterHost = pMesh;
    }

    // Front Pawn & Loan Plaque mounted cleanly in front of Wainscoting via mountOnBounds
    const plaqueW = Math.min(0.68 * S, L.vitrineW * 0.64);
    const plaqueH = Math.min(0.32 * S, wainPanelH * 0.82);
    const plaqueFrame = markNamedPart(makeMesh('pawn_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, frontWainCenterHost, '+z', 0.002 * S, [wainPanelW * 0.52, 0, 0], animGroup);
    mountSurfaceDecal('pawn_front_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    // Rear Outward-Swinging Service Doors (-Z Face)
    const doorBayW = L.vitrineW - 0.13 * S;
    const doorW = doorBayW * 0.485;
    const doorH = lowerH - 0.10 * S;
    const doorThick = 0.024 * S;
    const rearFaceZ = -L.counterD * 0.5 - 0.006 * S;
    const maxDoorDeg = 100;
    const openRad = (openAmount * maxDoorDeg * Math.PI) / 180;

    // Left-side (+X) rear door: panel extends toward -X, rotates -Y to swing outward toward -Z
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.vitrineCenterX + doorBayW * 0.5, lowerMidY, rearFaceZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-maxDoorDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openRad, 0] });
    const doorLPanel = makeMesh('rear_door_l', makeRecessedPanel(doorW, doorH, doorThick, 0.024 * S, 0.008 * S, 0.005 * S, { face: '-z' }), matWood);
    doorLPanel.position.set(-doorW * 0.5, 0, -doorThick * 0.5);
    const doorLKnob = makeMesh('rear_door_l_pull', makeRoundedBox(0.018 * S, 0.08 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
    doorLKnob.position.set(-doorW + 0.045 * S, 0.04 * S, -doorThick - 0.010 * S);
    doorLOff.add(doorLPanel, doorLKnob);

    // Right-side (-X) rear door: panel extends toward +X, rotates +Y to swing outward toward -Z
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.vitrineCenterX - doorBayW * 0.5, lowerMidY, rearFaceZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, maxDoorDeg] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openRad, 0] });
    const doorRPanel = makeMesh('rear_door_r', makeRecessedPanel(doorW, doorH, doorThick, 0.024 * S, 0.008 * S, 0.005 * S, { face: '-z' }), matWood);
    doorRPanel.position.set(doorW * 0.5, 0, -doorThick * 0.5);
    const doorRKnob = makeMesh('rear_door_r_pull', makeRoundedBox(0.018 * S, 0.08 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
    doorRKnob.position.set(doorW - 0.045 * S, 0.04 * S, -doorThick - 0.010 * S);
    doorROff.add(doorRPanel, doorRKnob);

    // 3. Upper Glass Display Vitrine (Velvet Tray + Brass/Iron Frame + Glass + Pawned Curios)
    const trayH = 0.056 * S;
    const trayY = L.lowerCabTopY + trayH * 0.5;
    const vitrineTray = markNamedPart(makeMesh(
        'vitrine_velvet_tray',
        makeRecessedPanel(L.vitrineW + 0.012 * S, trayH, L.counterD + 0.012 * S, 0.036 * S, trayH * 0.65, 0.008 * S, { upAxis: '+y' }),
        matTrim
    ));
    vitrineTray.position.set(L.vitrineCenterX, trayY, 0);
    const velvetFloor = makeMesh('vitrine_velvet_liner', makeRoundedBox(L.vitrineW - 0.068 * S, 0.014 * S, L.counterD - 0.068 * S, 0.005 * S, 1, 2.5), matVelvet);
    velvetFloor.position.set(L.vitrineCenterX, L.lowerCabTopY + 0.024 * S, 0);
    animGroup.add(vitrineTray, velvetFloor);

    const glassH = L.vitrineTopY - (L.lowerCabTopY + trayH) - 0.026 * S;
    const glassMidY = L.lowerCabTopY + trayH + glassH * 0.5;
    const frameHalfW = L.vitrineW * 0.5 - 0.020 * S;
    const frameHalfD = L.counterD * 0.5 - 0.020 * S;
    const postThick = 0.028 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`vitrine_post_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(postThick, glassH + 0.03 * S, postThick, 0.006 * S, 1, 2.5)), matBrass);
            p.position.set(L.vitrineCenterX + sx * frameHalfW, glassMidY, sz * frameHalfD);
            animGroup.add(p);
        }
    }
    const topRailFront = makeMesh('vitrine_top_rail_f', makeRoundedBox(L.vitrineW + 0.010 * S, 0.028 * S, 0.032 * S, 0.007 * S, 1, 2.5), matBrass);
    topRailFront.position.set(L.vitrineCenterX, L.vitrineTopY - 0.014 * S, frameHalfD);
    const topRailBack = makeMesh('vitrine_top_rail_b', makeRoundedBox(L.vitrineW + 0.010 * S, 0.028 * S, 0.032 * S, 0.007 * S, 1, 2.5), matBrass);
    topRailBack.position.set(L.vitrineCenterX, L.vitrineTopY - 0.014 * S, -frameHalfD);
    const topRailLeft = makeMesh('vitrine_top_rail_l', makeRoundedBox(0.032 * S, 0.028 * S, L.counterD - 0.05 * S, 0.007 * S, 1, 2.5), matBrass);
    topRailLeft.position.set(L.vitrineCenterX - frameHalfW, L.vitrineTopY - 0.014 * S, 0);
    const topRailRight = makeMesh('vitrine_top_rail_r', makeRoundedBox(0.032 * S, 0.028 * S, L.counterD - 0.05 * S, 0.007 * S, 1, 2.5), matBrass);
    topRailRight.position.set(L.vitrineCenterX + frameHalfW, L.vitrineTopY - 0.014 * S, 0);
    const ledStrip = markNamedPart(makeMesh('vitrine_led_strip', makeRoundedBox(L.vitrineW - 0.14 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(L.vitrineCenterX, L.vitrineTopY - 0.030 * S, frameHalfD - 0.024 * S);
    animGroup.add(topRailFront, topRailBack, topRailLeft, topRailRight, ledStrip);

    // Vitrine Glass Panes (FrontSide, depthWrite: false)
    const glassFront = markNamedPart(makeMesh('vitrine_glass_front', new THREE.BoxGeometry(L.vitrineW - 0.06 * S, glassH - 0.01 * S, 0.008 * S), matGlass, false));
    glassFront.position.set(L.vitrineCenterX, glassMidY, frameHalfD);
    const glassBack = makeMesh('vitrine_glass_back', new THREE.BoxGeometry(L.vitrineW - 0.06 * S, glassH - 0.01 * S, 0.008 * S), matGlass, false);
    glassBack.position.set(L.vitrineCenterX, glassMidY, -frameHalfD);
    const glassLeft = makeMesh('vitrine_glass_left', new THREE.BoxGeometry(0.008 * S, glassH - 0.01 * S, L.counterD - 0.06 * S), matGlass, false);
    glassLeft.position.set(L.vitrineCenterX - frameHalfW, glassMidY, 0);
    const glassTop = makeMesh('vitrine_glass_top', new THREE.BoxGeometry(L.vitrineW - 0.04 * S, 0.010 * S, L.counterD - 0.04 * S), matGlass, false);
    glassTop.position.set(L.vitrineCenterX, L.vitrineTopY - 0.012 * S, 0);
    animGroup.add(glassFront, glassBack, glassLeft, glassTop);

    // Interior Velvet Risers & Pawned Curios
    const floorY = L.lowerCabTopY + 0.031 * S;
    const riserBack = makeMesh('vitrine_velvet_riser', makeRoundedBox(L.vitrineW - 0.18 * S, 0.075 * S, 0.18 * S, 0.012 * S, 2, 2.4), matVelvet);
    riserBack.position.set(L.vitrineCenterX, floorY + 0.034 * S, -0.14 * S);
    animGroup.add(riserBack);

    const chaliceGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.018 * S], [0.014 * S, 0.042 * S], [0.018 * S, 0.088 * S], [0.052 * S, 0.125 * S], [0.056 * S, 0.165 * S], [0.046 * S, 0.165 * S], [0.038 * S, 0.122 * S], [0, 0.105 * S]], 12);
    const chalice = markNamedPart(makeMesh('curio_gold_chalice', chaliceGeo, matBrass));
    chalice.position.set(L.vitrineCenterX - L.vitrineW * 0.24, floorY + 0.068 * S, -0.14 * S);
    chaliceGeo.dispose();

    const camBody = markNamedPart(makeMesh('curio_vintage_camera', makeRoundedBox(0.14 * S, 0.09 * S, 0.075 * S, 0.012 * S, 2, 2.4), matIron));
    camBody.position.set(L.vitrineCenterX + L.vitrineW * 0.20, floorY + 0.110 * S, -0.14 * S);
    camBody.rotation.y = -0.22 + (rand() - 0.5) * 0.06;
    const camLensGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.032 * S, 0.042 * S], [0.024 * S, 0.046 * S], [0, 0.044 * S]], 10);
    const camLens = makeMesh('curio_camera_lens', camLensGeo, matBrass);
    camLens.rotation.x = Math.PI * 0.5;
    camLens.position.set(0, -0.004 * S, 0.032 * S);
    camBody.add(camLens);
    camLensGeo.dispose();

    const ringTray = makeMesh('curio_ring_tray', makeRoundedBox(0.22 * S, 0.024 * S, 0.14 * S, 0.008 * S, 2, 2.5), matTrim);
    ringTray.position.set(L.vitrineCenterX - 0.02 * S, floorY + 0.010 * S, 0.12 * S);
    ringTray.rotation.y = 0.08;
    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    for (let i = -1; i <= 1; i++) {
        const ring = makeMesh(`curio_ring_${i + 1}`, ringGeo, matBrass);
        ring.position.set(i * 0.056 * S, 0.018 * S, 0);
        ring.rotation.x = 0.45;
        const gem = makeMesh(`curio_ring_gem_${i + 1}`, new THREE.OctahedronGeometry(0.008 * S, 0), matGem);
        gem.position.set(0, 0.018 * S, 0);
        ring.add(gem);
        ringTray.add(ring);
    }
    ringGeo.dispose();

    const rWatch = 0.042 * S;
    const watchGeo = makeLatheProfile([[0, 0], [rWatch, 0.004 * S], [rWatch, 0.016 * S], [0, 0.020 * S]], 12);
    const pocketWatch = makeMesh('curio_pocket_watch', watchGeo, matBrass);
    pocketWatch.position.set(L.vitrineCenterX + L.vitrineW * 0.24, floorY + 0.014 * S, 0.14 * S);
    pocketWatch.rotation.set(0.38, -0.35, 0);
    watchGeo.dispose();

    const bullionBar = makeMesh('curio_gold_bar', makeRoundedBox(0.13 * S, 0.036 * S, 0.062 * S, 0.008 * S, 2, 2.4, 0.82), matBrass);
    bullionBar.position.set(L.vitrineCenterX - L.vitrineW * 0.26, floorY + 0.016 * S, 0.14 * S);
    bullionBar.rotation.y = 0.28;
    animGroup.add(chalice, camBody, ringTray, pocketWatch, bullionBar);

    // 4. Right Checkout Pedestal, Countertop & Rear Sliding Drawer
    const pedH = L.deskH - L.topThick - L.toeH;
    const pedMidY = L.toeH + pedH * 0.5;
    const rightPed = markNamedPart(makeMesh(
        'checkout_pedestal',
        makeRecessedPanel(L.rightW - 0.016 * S, pedH, L.counterD, 0.048 * S, L.counterD * 0.55, 0.010 * S, { face: '-z' }),
        matWood
    ));
    rightPed.position.set(L.rightCenterX, pedMidY, 0);

    const rightWainFront = makeMesh('checkout_front_wainscot', makeRecessedPanel(L.rightW - 0.11 * S, pedH - 0.09 * S, 0.028 * S, 0.028 * S, 0.012 * S, 0.006 * S, { face: '+z' }), matWood);
    rightWainFront.position.set(L.rightCenterX, pedMidY, L.counterD * 0.5 + 0.004 * S);

    const sideWainRight = makeMesh('counter_side_wainscot_r', makeRecessedPanel(0.028 * S, pedH - 0.10 * S, L.counterD - 0.14 * S, 0.028 * S, 0.012 * S, 0.006 * S, { face: '+x' }), matWood);
    sideWainRight.position.set(L.counterW * 0.5 + 0.002 * S, pedMidY, 0);

    const sideWainLeft = makeMesh('counter_side_wainscot_l', makeRecessedPanel(0.028 * S, lowerH - 0.09 * S, L.counterD - 0.14 * S, 0.028 * S, 0.012 * S, 0.006 * S, { face: '-x' }), matWood);
    sideWainLeft.position.set(-L.counterW * 0.5 - 0.002 * S, lowerMidY, 0);

    const checkoutTop = markNamedPart(makeMesh('checkout_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.rightW + 0.024 * S, L.topThick, L.counterD + 0.045 * S, 0.016 * S, 2, L.smooth)), matTrim));
    checkoutTop.position.set(L.rightCenterX + 0.012 * S, L.deskH - L.topThick * 0.5, 0.006 * S);

    const appraisalMat = makeMesh('appraisal_leather_mat', makeRoundedBox(L.rightW * 0.52, 0.008 * S, L.counterD * 0.42, 0.004 * S, 1, 2.5), matLeather);
    appraisalMat.position.set(L.rightCenterX - L.rightW * 0.12, L.deskH + 0.004 * S, 0.12 * S);

    const rearCableBox = makeMesh('rear_cable_channel', makeRecessedPanel(L.rightW * 0.62, 0.09 * S, 0.065 * S, 0.012 * S, 0.045 * S, 0.005 * S, { upAxis: '+y' }), matIron);
    rearCableBox.position.set(L.rightCenterX, L.toeH + 0.16 * S, -L.counterD * 0.5 + 0.08 * S);
    animGroup.add(rightPed, rightWainFront, sideWainRight, sideWainLeft, checkoutTop, appraisalMat, rearCableBox);

    // Rear Sliding Cash / Ticket Drawer (-Z Face, Prismatic Slide)
    const drawerY = L.deskH - L.topThick - L.drawerH * 0.5 - 0.055 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.rightCenterX, drawerY, -L.counterD * 0.5 + 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('checkout_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('checkout_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('checkout_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 5. Urban Cash Register & Brass Service Bell on Checkout Top
    const regX = L.rightCenterX + L.rightW * 0.14;
    const regZ = -0.10 * S;
    const regBase = markNamedPart(makeMesh('cash_register_base', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.075 * S, 0.26 * S, 0.012 * S, 2, 2.4)), matIron));
    regBase.position.set(regX, L.deskH + 0.036 * S, regZ);
    const regUpper = makeMesh('cash_register_housing', makeRoundedBox(0.25 * S, 0.12 * S, 0.16 * S, 0.014 * S, 2, 2.4, 0.88), matIron);
    regUpper.position.set(regX, L.deskH + 0.120 * S, regZ + 0.03 * S);
    const regKeyPad = makeMesh('cash_register_keypad', makeRoundedBox(0.21 * S, 0.024 * S, 0.11 * S, 0.006 * S, 1, 2.5), matBrass);
    regKeyPad.position.set(regX, L.deskH + 0.095 * S, regZ - 0.06 * S);
    regKeyPad.rotation.x = 0.34;
    const regTurret = makeMesh('cash_register_display_turret', makeRoundedBox(0.18 * S, 0.072 * S, 0.052 * S, 0.008 * S, 1, 2.5), matIron);
    regTurret.position.set(regX, L.deskH + 0.210 * S, regZ + 0.04 * S);
    mountSurfaceDecal('register_price_decal', regTurret, matRegisterDecal, [0.155 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0045 });
    animGroup.add(regBase, regUpper, regKeyPad, regTurret);

    const rBell = 0.044 * S;
    const bellGeo = makeLatheProfile([[0, 0], [rBell, 0], [rBell * 0.92, 0.016 * S], [rBell * 0.65, 0.038 * S], [rBell * 0.18, 0.048 * S], [rBell * 0.22, 0.056 * S], [0, 0.058 * S]], 12);
    const serviceBell = makeMesh('counter_service_bell', bellGeo, matBrass);
    serviceBell.position.set(L.rightCenterX - L.rightW * 0.24, L.deskH, 0.18 * S);
    animGroup.add(serviceBell);
    bellGeo.dispose();

    // 6. Toggleable Security Grille Partition & Pass-Through Deal Tray (Structure Knob)
    const cageMeshes = [];
    if (L.hasSecurityCage) {
        const cageZ = L.counterD * 0.5 - 0.075 * S;
        const postW = 0.046 * S;
        const xLeft = -L.counterW * 0.5 + 0.045 * S;
        const xMid = L.splitX;
        const xRight = L.counterW * 0.5 - 0.045 * S;

        for (const [idx, px, botY] of [[0, xLeft, L.vitrineTopY - 0.02 * S], [1, xMid, L.deskH - 0.02 * S], [2, xRight, L.deskH - 0.02 * S]]) {
            const pH = L.cageTopY - botY;
            const post = markNamedPart(makeMesh(`security_post_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(postW, pH, postW, 0.008 * S, 2, 2.5)), matIron));
            post.position.set(px, botY + pH * 0.5, cageZ);
            animGroup.add(post);
            cageMeshes.push(post);
        }

        const headerBeam = markNamedPart(makeMesh('security_header_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.02 * S, 0.068 * S, 0.064 * S, 0.010 * S, 2, 2.5)), matIron));
        headerBeam.position.set(0, L.cageTopY + 0.022 * S, cageZ);
        animGroup.add(headerBeam);
        cageMeshes.push(headerBeam);

        // Overhead Illuminated Neon Sign Box
        const neonSignW = Math.min(0.86 * S, L.counterW * 0.54);
        const neonSignH = 0.16 * S;
        const neonBox = markNamedPart(makeMesh('security_neon_signbox', bakeConvexEdgeHighlight(makeRoundedBox(neonSignW, neonSignH, 0.044 * S, 0.010 * S, 2, 2.5)), matIron));
        neonBox.position.set(0, L.cageTopY + 0.024 * S, cageZ + 0.042 * S);
        mountSurfaceDecal('cage_header_sign_decal', neonBox, matCageSignDecal, [neonSignW * 0.90, neonSignH * 0.80], { face: '+z', surfaceOffset: 0.0045 });
        animGroup.add(neonBox);
        cageMeshes.push(neonBox);

        // Security Bars over Vitrine Section
        const rBar = 0.008 * S;
        const barCount = Math.max(4, Math.round(L.vitrineW / (0.19 * S)));
        for (let i = 1; i < barCount; i++) {
            const bx = xLeft + (i / barCount) * (xMid - xLeft);
            const bar = makeStrutBetween(`security_bar_${i}`, [bx, L.vitrineTopY - 0.01 * S, cageZ], [bx, L.cageTopY, cageZ], rBar, matIron, { parent: animGroup, embed: 0.012 * S });
            cageMeshes.push(bar);
        }

        // Protective Bulletproof Glass + Circular Intercom Grille over Checkout Section
        const passGapH = 0.14 * S;
        const shieldBotY = L.deskH + passGapH;
        const shieldH = L.cageTopY - shieldBotY;
        const shieldW = (xRight - xMid) - postW;
        const shieldGlass = makeMesh('security_shield_glass', new THREE.BoxGeometry(shieldW, shieldH, 0.012 * S), matGlass, false);
        shieldGlass.position.set((xMid + xRight) * 0.5, shieldBotY + shieldH * 0.5, cageZ);
        const shieldSill = makeMesh('security_shield_sill', makeRoundedBox(shieldW + 0.01 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.5), matIron);
        shieldSill.position.set((xMid + xRight) * 0.5, shieldBotY, cageZ);
        animGroup.add(shieldGlass, shieldSill);
        cageMeshes.push(shieldGlass, shieldSill);

        const rIntercom = 0.058 * S;
        const intercomGeo = makeLatheProfile([[0, 0], [rIntercom, 0], [rIntercom, 0.020 * S], [0, 0.022 * S]], 14);
        const intercomDisc = makeMesh('security_intercom_disc', intercomGeo, matBrass);
        intercomDisc.rotation.x = Math.PI * 0.5;
        intercomDisc.position.set((xMid + xRight) * 0.5, shieldBotY + shieldH * 0.48, cageZ + 0.006 * S);
        animGroup.add(intercomDisc);
        mountSurfaceDecal('intercom_grille_decal', intercomDisc, matIntercomDecal, [rIntercom * 1.72, rIntercom * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });
        intercomGeo.dispose();

        // Recessed Stainless Steel Pass-Through Deal Tray
        const dealTray = markNamedPart(makeMesh('security_deal_tray', makeRecessedPanel(Math.min(0.34 * S, shieldW * 0.72), 0.026 * S, 0.22 * S, 0.022 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }), matBrass));
        dealTray.position.set((xMid + xRight) * 0.5, L.deskH + 0.011 * S, cageZ);
        animGroup.add(dealTray);
        cageMeshes.push(dealTray);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.rightCenterX - L.rightW * 0.12, L.deskH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.vitrineCenterX, L.vitrineTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.vitrineCenterX, floorY + 0.072 * S, -0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider([toeKick, vitrineCab, vitrineTray, glassFront, rightPed, checkoutTop], { name: 'col_pawn_counter_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (L.hasSecurityCage && cageMeshes.length > 0) {
        addAutoCollider(cageMeshes, { name: 'col_pawn_security_cage', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}