// Asset: studio_canvas_board | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'studio_canvas_board',
    name: 'Studio Canvas Board',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['art_easel', 'canvas_board', 'adjustable_tilt', 'storage_tray'],
    sceneTags: ['canvas_board', 'easel', 'art_studio', 'painting', 'creator_studio', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'beech_studio', options: ['beech_studio', 'walnut_atelier', 'slate_gallery'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boardWidth: { type: 'number', group: 'proportion', default: 0.74, min: 0.56, max: 0.96, step: 0.08 },
        hasPaintTray: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Beech Studio Easel', values: { colorway: 'beech_studio', accentColor: '', boardWidth: 0.74, hasPaintTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sketch Board', values: { colorway: 'walnut_atelier', accentColor: '', boardWidth: 0.56, hasPaintTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gallery Board', values: { colorway: 'slate_gallery', accentColor: '', boardWidth: 0.96, hasPaintTray: true, openAmount: 0.6, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Atelier Session', values: { colorway: 'walnut_atelier', accentColor: '#FF9E2C', boardWidth: 0.82, hasPaintTray: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tilted Minimal Display', values: { colorway: 'slate_gallery', accentColor: '#00E5FF', boardWidth: 0.88, hasPaintTray: false, openAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_drafting_stool', 'artist_supply_trolley', 'framed_gallery_painting', 'studio_ring_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['beech_studio', 'walnut_atelier', 'slate_gallery'], 'beech_studio');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boardWidth = clamp(options.boardWidth, 0.56, 0.96, 0.74);
    const hasPaintTray = options.hasPaintTray !== undefined ? Boolean(options.hasPaintTray) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boardWidth, hasPaintTray, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const PALETTES = {
        beech_studio: { wood: '#C89B6E', woodDark: '#8E6138', frame: '#7A502C', brass: '#D4A24C', iron: '#3A414A', canvas: '#F7F1E5', ceramic: '#2F6FD6', accent: '#C93B4B', glow: '#FF9E2C' },
        walnut_atelier: { wood: '#7C502E', woodDark: '#4F301A', frame: '#5A3A22', brass: '#D8A84E', iron: '#2C313A', canvas: '#F4ECDC', ceramic: '#3B8C5A', accent: '#E07A2F', glow: '#FF9E2C' },
        slate_gallery: { wood: '#4A5260', woodDark: '#303640', frame: '#2A2F38', brass: '#B8C4D0', iron: '#232830', canvas: '#F6F7FA', ceramic: '#C93B4B', accent: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.beech_studio;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boardW: boardWidth * S,
        boardH: boardWidth * 1.16 * S,
        boardThick: 0.044 * S,
        frameBorder: 0.042 * S,
        baseW: Math.max(0.62 * S, boardWidth * 0.86 * S),
        baseD: 0.66 * S,
        skidW: 0.062 * S,
        skidH: 0.052 * S,
        footH: 0.020 * S,
        mastZ: -0.06 * S,
        mastX: Math.max(0.62 * S, boardWidth * 0.86 * S) * 0.34,
        shelfY: 0.74 * S,
        shelfH: 0.036 * S,
        shelfD: 0.28 * S,
        drawerW: Math.max(0.36 * S, boardWidth * 0.50 * S),
        drawerH: 0.088 * S,
        drawerD: 0.22 * S,
        drawerStroke: 0.16 * S,
        mastRailW: 0.044 * S,
        mastRailD: 0.044 * S,
        ledgeH: 0.034 * S,
        ledgeD: 0.095 * S,
        hasPaintTray
    });

    const matWood = makeMat('mat_easel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_easel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
    const matFrame = makeMat('mat_canvas_frame', 'wood_natural', { color: pal.frame, roughness: 0.68, metalness: 0.03 });
    const matBrass = makeMat('mat_easel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_easel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matRubber = makeMat('mat_easel_rubber', 'secondary_trim', { color: '#282C34', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matCanvas = makeMat('mat_canvas_cloth', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_studio_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.18, metalness: 0.06 });
    const matAccent = makeMat('mat_studio_accent', 'cloth_accent', { color: pal.accent, roughness: 0.44, metalness: 0.04 });
    const matPaintRed = makeMat('mat_paint_red', 'primary_surface', { color: '#D64545', roughness: 0.16, metalness: 0.04 });
    const matPaintBlue = makeMat('mat_paint_blue', 'primary_surface', { color: '#2F6FD6', roughness: 0.16, metalness: 0.04 });
    const matPaintYellow = makeMat('mat_paint_yellow', 'primary_surface', { color: '#F2C14E', roughness: 0.16, metalness: 0.04 });
    const matPaintGreen = makeMat('mat_paint_green', 'primary_surface', { color: '#3B8C5A', roughness: 0.16, metalness: 0.04 });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matArtwork = makeCanvasDecal('mat_canvas_artwork', (ctx, w, h) => {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.62);
        skyGrad.addColorStop(0, '#4E8CD8');
        skyGrad.addColorStop(0.55, '#9BD1F2');
        skyGrad.addColorStop(1, '#FCE2B6');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#FFF5D6';
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.24, w * 0.11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#6B7EA8';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.58);
        ctx.lineTo(w * 0.24, h * 0.34);
        ctx.lineTo(w * 0.52, h * 0.52);
        ctx.lineTo(w * 0.78, h * 0.38);
        ctx.lineTo(w, h * 0.55);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.66);
        ctx.quadraticCurveTo(w * 0.28, h * 0.52, w * 0.58, h * 0.64);
        ctx.quadraticCurveTo(w * 0.82, h * 0.72, w, h * 0.58);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2E6F40';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.78);
        ctx.quadraticCurveTo(w * 0.42, h * 0.66, w, h * 0.80);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#7EC4E8';
        ctx.lineWidth = w * 0.065;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.56, h * 0.62);
        ctx.quadraticCurveTo(w * 0.40, h * 0.76, w * 0.66, h * 0.96);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 246, 229, 0.45)';
        ctx.lineWidth = w * 0.014;
        for (let i = 0; i < 6; i++) {
            const yy = h * (0.14 + i * 0.045);
            ctx.beginPath();
            ctx.moveTo(w * (0.10 + (i % 2) * 0.08), yy);
            ctx.lineTo(w * (0.34 + (i % 3) * 0.06), yy);
            ctx.stroke();
        }

        ctx.fillStyle = '#2E333B';
        ctx.font = `italic 600 ${Math.round(w * 0.042)}px Georgia, serif`;
        ctx.textAlign = 'right';
        ctx.fillText('Atelier 01', w * 0.92, h * 0.94, w * 0.35);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.beech_studio;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_easel_wood) matByName.mat_easel_wood.color.set(p.wood);
        if (matByName.mat_easel_wood_dark) matByName.mat_easel_wood_dark.color.set(p.woodDark);
        if (matByName.mat_canvas_frame) matByName.mat_canvas_frame.color.set(p.frame);
        if (matByName.mat_easel_brass) matByName.mat_easel_brass.color.set(p.brass);
        if (matByName.mat_easel_iron) matByName.mat_easel_iron.color.set(p.iron);
        if (matByName.mat_canvas_cloth) matByName.mat_canvas_cloth.color.set(p.canvas);
        if (matByName.mat_studio_ceramic) matByName.mat_studio_ceramic.color.set(p.ceramic);
        if (matByName.mat_studio_accent) matByName.mat_studio_accent.color.set(p.accent);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // ---- 1. H-Frame Floor Base & Structural Pedestal (animGroup) ----
    const skidCenterY = L.footH + L.skidH * 0.5 - 0.004 * S;
    const skidX = L.baseW * 0.5 - L.skidW * 0.5;
    const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, L.footH * 0.7], [0.024 * S, L.footH], [0, L.footH]], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`easel_base_skid_${tag}`, makeRoundedBox(L.skidW, L.skidH, L.baseD, 0.012 * S, 2, smoothVal), matWood));
        skid.position.set(sx * skidX, skidCenterY, 0);
        animGroup.add(skid);

        for (const sz of [-1, 1]) {
            const fTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`easel_foot_pad_${fTag}`, footGeo, matRubber);
            pad.position.set(sx * skidX, 0, sz * (L.baseD * 0.5 - 0.055 * S));
            animGroup.add(pad);
        }
    }
    footGeo.dispose();

    const crossSpan = L.baseW - L.skidW * 1.4;
    const crossH = L.skidH - 0.010 * S;
    const baseFrontZ = L.baseD * 0.30;
    const baseRearZ = -L.baseD * 0.36;
    for (const [cName, cz] of [['easel_base_front', baseFrontZ], ['easel_base_mid', L.mastZ], ['easel_base_rear', baseRearZ]]) {
        const bar = markNamedPart(makeMesh(cName, makeRoundedBox(crossSpan, crossH, 0.048 * S, 0.008 * S, 2, smoothVal), matWoodDark));
        bar.position.set(0, skidCenterY, cz);
        animGroup.add(bar);
    }

    const lowerPostH = L.shelfY - skidCenterY;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`easel_lower_post_${tag}`, makeRoundedBox(L.mastRailW, lowerPostH + 0.02 * S, L.mastRailD, 0.008 * S, 2, smoothVal), matWood));
        post.position.set(sx * L.mastX, skidCenterY + lowerPostH * 0.5, L.mastZ);
        animGroup.add(post);

        makeStrutBetween(`easel_front_brace_${tag}`, [sx * L.mastX, skidCenterY + 0.006 * S, baseFrontZ], [sx * L.mastX, L.shelfY - 0.04 * S, L.mastZ + 0.01 * S], 0.017 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween(`easel_rear_brace_${tag}`, [sx * L.mastX, skidCenterY + 0.006 * S, baseRearZ], [sx * L.mastX, L.shelfY - 0.04 * S, L.mastZ - 0.01 * S], 0.018 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });

        const knuckle = makeMesh(`easel_hinge_knuckle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.064 * S, 0.064 * S, 0.008 * S, 2, 2.4)), matIron);
        knuckle.position.set(sx * (L.mastX + L.mastRailW * 0.5 + 0.010 * S), L.shelfY, L.mastZ);
        const knobGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.016 * S], [0.024 * S, 0.020 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]], 10);
        const knob = makeMesh(`easel_hinge_knob_${tag}`, knobGeo, matBrass);
        knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(sx * (L.mastX + L.mastRailW * 0.5 + 0.020 * S), L.shelfY, L.mastZ);
        animGroup.add(knuckle, knob);
        knobGeo.dispose();
    }

    const rearCrossBrace = makeMesh('easel_rear_crossbrace', makeRoundedBox(L.mastX * 2 + 0.02 * S, 0.042 * S, 0.028 * S, 0.006 * S, 2, smoothVal), matWood);
    rearCrossBrace.position.set(0, L.shelfY * 0.48, (baseRearZ + L.mastZ) * 0.5);
    animGroup.add(rearCrossBrace);

    // ---- 2. Horizontal Ergonomic Studio Shelf & Optional Supply Tray / Drawer ----
    const shelfZ = L.mastZ + 0.11 * S;
    const shelfMesh = markNamedPart(makeMesh('easel_supply_shelf', makeRoundedBox(L.baseW * 0.94, L.shelfH, L.shelfD, 0.010 * S, 2, smoothVal), matWood));
    shelfMesh.position.set(0, L.shelfY - L.shelfH * 0.5, shelfZ);
    animGroup.add(shelfMesh);

    const shelfLip = makeMesh('easel_shelf_front_lip', makeRoundedBox(L.baseW * 0.92, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    shelfLip.position.set(0, L.shelfY + 0.006 * S, shelfZ + L.shelfD * 0.5 - 0.012 * S);
    animGroup.add(shelfLip);

    let drawerOff = null;
    if (L.hasPaintTray) {
        const housingY = L.shelfY - L.shelfH - L.drawerH * 0.5 - 0.008 * S;
        const housing = markNamedPart(makeMesh('tray_drawer_housing', makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.032 * S, L.drawerD + 0.024 * S, 0.018 * S, L.drawerD, 0.006 * S, { upAxis: '+z' }), matWoodDark));
        housing.position.set(0, housingY, shelfZ);
        animGroup.add(housing);

        const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, housingY, shelfZ + L.drawerD * 0.5], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

        const drawerBox = markNamedPart(makeMesh('supply_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
        drawerBox.position.set(0, 0, -L.drawerD * 0.5);
        const drawerFace = makeMesh('supply_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, 2.4)), matFrame);
        drawerFace.position.set(0, 0, 0.008 * S);
        const drawerPull = makeMesh('supply_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
        drawerPull.position.set(0, 0, 0.024 * S);
        drawerOff.add(drawerBox, drawerFace, drawerPull);

        const tubeGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.015 * S, 0.085 * S], [0.007 * S, 0.098 * S], [0.007 * S, 0.112 * S], [0, 0.112 * S]], 10);
        const tubeMats = [matPaintRed, matPaintBlue, matPaintYellow];
        for (let i = 0; i < 3; i++) {
            const tube = makeMesh(`paint_tube_${i + 1}`, tubeGeo, tubeMats[i]);
            tube.rotation.set(Math.PI * 0.5, 0, (i - 1) * 0.18);
            tube.position.set((i - 1) * 0.055 * S, -L.drawerH * 0.22, -L.drawerD * 0.52);
            drawerOff.add(tube);
        }
        tubeGeo.dispose();

        // Asymmetric Studio Props on Shelf: Ceramic Brush Cup (-X) & Artist Palette (+X)
        const cupX = -L.baseW * 0.30;
        const cupZ = shelfZ + 0.045 * S;
        const cupGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.03 * S], [0.040 * S, 0.105 * S], [0.034 * S, 0.105 * S], [0.032 * S, 0.02 * S], [0, 0.02 * S]], 14);
        const brushCup = markNamedPart(makeMesh('studio_brush_cup', cupGeo, matCeramic));
        brushCup.position.set(cupX, L.shelfY - 0.003 * S, cupZ);
        animGroup.add(brushCup);
        cupGeo.dispose();

        const handleGeo = makeLatheProfile([[0, 0], [0.004 * S, 0], [0.007 * S, 0.14 * S], [0.005 * S, 0.18 * S], [0, 0.18 * S]], 8);
        const ferruleGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.026 * S], [0, 0.026 * S]], 8);
        const bristleGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.009 * S, 0.016 * S], [0.002 * S, 0.034 * S], [0, 0.036 * S]], 8);
        const brushSpecs = [
            { dx: -0.012, dz: 0.008, rx: 0.12, rz: 0.16, mat: matPaintRed },
            { dx: 0.010, dz: -0.006, rx: -0.10, rz: -0.14, mat: matPaintBlue },
            { dx: 0.002, dz: 0.012, rx: 0.15, rz: -0.06, mat: matPaintYellow },
            { dx: -0.006, dz: -0.010, rx: -0.14, rz: 0.10, mat: matPaintGreen }
        ];
        for (let i = 0; i < brushSpecs.length; i++) {
            const b = brushSpecs[i];
            const bGroup = new THREE.Group();
            bGroup.name = `artist_brush_${i + 1}`;
            bGroup.position.set(cupX + b.dx * S, L.shelfY + 0.018 * S, cupZ + b.dz * S);
            bGroup.rotation.set(b.rx, 0, b.rz);
            const hMesh = makeMesh(`brush_handle_${i + 1}`, handleGeo, matWoodDark);
            const fMesh = makeMesh(`brush_ferrule_${i + 1}`, ferruleGeo, matBrass);
            fMesh.position.y = 0.175 * S;
            const brMesh = makeMesh(`brush_tip_${i + 1}`, bristleGeo, b.mat);
            brMesh.position.y = 0.198 * S;
            bGroup.add(hMesh, fMesh, brMesh);
            animGroup.add(bGroup);
        }
        handleGeo.dispose(); ferruleGeo.dispose(); bristleGeo.dispose();

        const palX = L.baseW * 0.24;
        const palZ = shelfZ + 0.04 * S;
        const palOutline = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const rx = 0.115 * S * (1 + 0.14 * Math.cos(a - 0.5));
            const ry = 0.082 * S * (1 - 0.16 * Math.sin(a * 2));
            palOutline.push([Math.cos(a) * rx, Math.sin(a) * ry]);
        }
        const thumbHole = [];
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            thumbHole.push([-0.055 * S + Math.cos(a) * 0.018 * S, -0.022 * S + Math.sin(a) * 0.014 * S]);
        }
        const paletteGeo = makeBeveledExtrude(palOutline, 0.012 * S, 0.003 * S, { axis: 'y', holes: [thumbHole] });
        const paletteMesh = markNamedPart(makeMesh('artist_palette', paletteGeo, matWood));
        paletteMesh.position.set(palX, L.shelfY + 0.005 * S, palZ);
        paletteMesh.rotation.y = -0.28;
        animGroup.add(paletteMesh);

        const dabGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.013 * S, 0.007 * S], [0, 0.010 * S]], 10);
        const dabList = [
            { x: -0.03, z: -0.036, mat: matPaintRed },
            { x: 0.012, z: -0.042, mat: matPaintYellow },
            { x: 0.052, z: -0.026, mat: matPaintBlue },
            { x: 0.068, z: 0.012, mat: matPaintGreen },
            { x: 0.040, z: 0.038, mat: matAccent }
        ];
        for (let i = 0; i < dabList.length; i++) {
            const d = dabList[i];
            const dab = makeMesh(`palette_dab_${i + 1}`, dabGeo, d.mat);
            dab.position.set(d.x * S, 0.006 * S, d.z * S);
            paletteMesh.add(dab);
        }
        dabGeo.dispose();
    }

    // ---- 3. Hinged Tilting Upper Mast & Canvas Board Assembly (lid_pivot) ----
    const boardPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.shelfY, L.mastZ], {
        role: 'easel_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-26, 10] }, defaultOpenRatio: openAmount
    }));
    const tiltRad = -0.08 - openAmount * 0.24;
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [tiltRad, 0, 0] });

    const upperMastH = L.boardH + 0.24 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`easel_upper_mast_${tag}`, makeRoundedBox(L.mastRailW, upperMastH, L.mastRailD, 0.008 * S, 2, smoothVal), matWood));
        rail.position.set(sx * L.mastX, upperMastH * 0.5 - 0.02 * S, 0);
        boardOff.add(rail);
    }
    const centerSpine = markNamedPart(makeMesh('easel_center_spine', makeRoundedBox(0.052 * S, upperMastH - 0.02 * S, 0.034 * S, 0.008 * S, 2, smoothVal), matWoodDark));
    centerSpine.position.set(0, upperMastH * 0.5 - 0.02 * S, -0.004 * S);
    const mastCrown = markNamedPart(makeMesh('easel_mast_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.mastX * 2 + L.mastRailW + 0.04 * S, 0.052 * S, 0.062 * S, 0.012 * S, 2, smoothVal)), matWoodDark));
    mastCrown.position.set(0, upperMastH - 0.015 * S, 0);
    boardOff.add(centerSpine, mastCrown);

    // Lower Canvas Support Ledge
    const ledgeYLocal = 0.068 * S;
    const ledgeZLocal = L.mastRailD * 0.5 + L.ledgeD * 0.5 - 0.008 * S;
    const canvasLedge = markNamedPart(makeMesh('canvas_support_ledge', makeRoundedBox(L.boardW + 0.08 * S, L.ledgeH, L.ledgeD, 0.008 * S, 2, smoothVal), matWoodDark));
    canvasLedge.position.set(0, ledgeYLocal, ledgeZLocal);
    const ledgeRetainer = makeMesh('canvas_ledge_retainer', makeRoundedBox(L.boardW + 0.06 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    ledgeRetainer.position.set(0, ledgeYLocal + L.ledgeH * 0.5 + 0.005 * S, ledgeZLocal + L.ledgeD * 0.5 - 0.014 * S);
    boardOff.add(canvasLedge, ledgeRetainer);

    // Stretched Canvas Board (Frame + Recessed Rear Stretcher + Front Cloth + Artwork Decal)
    const boardCenterY = ledgeYLocal + L.ledgeH * 0.5 + L.boardH * 0.5 - 0.004 * S;
    const boardCenterZ = L.mastRailD * 0.5 + L.boardThick * 0.5 + 0.006 * S;

    const canvasFrame = markNamedPart(makeMesh('canvas_outer_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardThick, 0.010 * S, 2, smoothVal)), matFrame));
    canvasFrame.position.set(0, boardCenterY, boardCenterZ);
    boardOff.add(canvasFrame);

    const innerW = L.boardW - L.frameBorder * 2;
    const innerH = L.boardH - L.frameBorder * 2;
    const canvasFace = markNamedPart(makeMesh('canvas_cloth_surface', makeRoundedBox(innerW, innerH, 0.014 * S, 0.004 * S, 2, 2.5), matCanvas));
    canvasFace.position.set(0, boardCenterY, boardCenterZ + L.boardThick * 0.5 + 0.002 * S);
    boardOff.add(canvasFace);

    mountSurfaceDecal('canvas_artwork_decal', canvasFace, matArtwork, [innerW * 0.94, innerH * 0.94], {
        face: '+z', surfaceOffset: 0.0045, parent: boardOff
    });

    // Detailed Rear Stretcher Cavity & Tension Wedges (BACK 3/4 Polish)
    const backRecess = markNamedPart(makeMesh('canvas_back_stretcher', makeRecessedPanel(L.boardW - 0.032 * S, L.boardH - 0.032 * S, 0.022 * S, 0.044 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }), matWood));
    backRecess.position.set(0, boardCenterY, boardCenterZ - L.boardThick * 0.5 - 0.002 * S);
    const backCrossbar = makeMesh('canvas_back_crossbar', makeRoundedBox(L.boardW - 0.11 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5), matWoodDark);
    backCrossbar.position.set(0, boardCenterY, boardCenterZ - L.boardThick * 0.5 - 0.001 * S);
    boardOff.add(backRecess, backCrossbar);

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
            const bracket = makeMesh(`canvas_corner_bracket_${cTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, L.boardThick + 0.008 * S, 0.005 * S, 1, 2.5)), matBrass);
            bracket.position.set(sx * (L.boardW * 0.5 - 0.022 * S), boardCenterY + sy * (L.boardH * 0.5 - 0.022 * S), boardCenterZ);
            const wedge = makeMesh(`canvas_tension_wedge_${cTag}`, makeRoundedBox(0.036 * S, 0.016 * S, 0.010 * S, 0.002 * S, 1, 2.4), matWoodDark);
            wedge.position.set(sx * (L.boardW * 0.5 - 0.088 * S), boardCenterY + sy * (L.boardH * 0.5 - 0.088 * S), boardCenterZ - L.boardThick * 0.5 - 0.002 * S);
            wedge.rotation.z = sx * sy * 0.78;
            boardOff.add(bracket, wedge);
        }
        const dRing = makeMesh(`canvas_back_dring_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
        dRing.position.set(sx * (L.boardW * 0.36), boardCenterY + L.boardH * 0.18, boardCenterZ - L.boardThick * 0.5 - 0.012 * S);
        boardOff.add(dRing);
    }

    // Upper Sliding Canvas Clamp + Brass Wing-Nut
    const clampY = boardCenterY + L.boardH * 0.5 + 0.018 * S;
    const topClamp = markNamedPart(makeMesh('canvas_top_clamp', makeRoundedBox(0.16 * S, 0.044 * S, L.boardThick + 0.052 * S, 0.008 * S, 2, smoothVal), matWoodDark));
    topClamp.position.set(0, clampY, boardCenterZ - 0.012 * S);
    const clampNut = makeMesh('canvas_clamp_wingnut', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5)), matBrass);
    clampNut.position.set(0, clampY, -L.mastRailD * 0.5 - 0.018 * S);
    boardOff.add(topClamp, clampNut);

    // Clip-On Gallery Picture Lamp (when hasPaintTray is active)
    if (L.hasPaintTray) {
        const lampBaseY = upperMastH + 0.012 * S;
        const lampMount = makeMesh('studio_lamp_clip', makeRoundedBox(0.068 * S, 0.036 * S, 0.056 * S, 0.007 * S, 2, 2.4), matIron);
        lampMount.position.set(0, lampBaseY, 0.008 * S);
        boardOff.add(lampMount);

        makeStrutBetween('studio_lamp_neck_1', [0, lampBaseY + 0.01 * S, 0.01 * S], [0, lampBaseY + 0.095 * S, 0.08 * S], 0.008 * S, matBrass, { parent: boardOff, embed: 0.01 * S });
        makeStrutBetween('studio_lamp_neck_2', [0, lampBaseY + 0.095 * S, 0.08 * S], [0, lampBaseY + 0.082 * S, 0.22 * S], 0.008 * S, matBrass, { parent: boardOff, embed: 0.01 * S });

        const lampHood = markNamedPart(makeMesh('studio_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.42, 0.034 * S, 0.054 * S, 0.010 * S, 2, 2.4)), matBrass));
        lampHood.position.set(0, lampBaseY + 0.072 * S, 0.23 * S);
        lampHood.rotation.x = 0.42;
        const lampBulb = makeMesh('studio_lamp_diffuser', makeRoundedBox(L.boardW * 0.36, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.5), matGlow, false);
        lampBulb.position.set(0, lampBaseY + 0.056 * S, 0.222 * S);
        lampBulb.rotation.x = 0.42;
        boardOff.add(lampHood, lampBulb);
    }

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.shelfY, shelfZ + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', boardOff, [0, upperMastH + 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    if (drawerOff) {
        addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    } else {
        addSocket('interior_socket', animGroup, [0, L.shelfY, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(animGroup, { name: 'col_easel_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(canvasFrame, { name: 'col_canvas_board', type: 'box', parentNode: boardOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}