// Asset: art_easel | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Studio A-frame artist easel with sliding supply drawer, rear folding leg, stretched painted canvas, palette, and clip-on studio lamp.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'art_easel',
    name: 'Artisan Studio Easel',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['art_easel', 'adjustable_tilt', 'openable_drawer', 'surface_placement'],
    sceneTags: ['easel', 'art', 'studio', 'painting', 'canvas', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_beech', options: ['warm_beech', 'walnut_atelier', 'gallery_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        easelWidth: { type: 'number', group: 'proportion', default: 0.72, min: 0.58, max: 0.88, step: 0.06 },
        hasCanvasAndPalette: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Beech Atelier', values: { colorway: 'warm_beech', accentColor: '', easelWidth: 0.72, hasCanvasAndPalette: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sketch Easel', values: { colorway: 'gallery_birch', accentColor: '', easelWidth: 0.58, hasCanvasAndPalette: true, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Open Atelier', values: { colorway: 'walnut_atelier', accentColor: '', easelWidth: 0.88, hasCanvasAndPalette: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Late Night Painting', values: { colorway: 'walnut_atelier', accentColor: '#FF9E2C', easelWidth: 0.78, hasCanvasAndPalette: true, openAmount: 0.4, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Bare Gallery Frame', values: { colorway: 'gallery_birch', accentColor: '#00E5FF', easelWidth: 0.72, hasCanvasAndPalette: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_drafting_stool', 'artist_supply_cart', 'gallery_sculpture_pedestal', 'studio_track_spotlight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_beech', 'walnut_atelier', 'gallery_birch'], 'warm_beech');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const easelWidth = clamp(options.easelWidth, 0.58, 0.88, 0.72);
    const hasCanvasAndPalette = options.hasCanvasAndPalette !== undefined ? Boolean(options.hasCanvasAndPalette) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, easelWidth, hasCanvasAndPalette, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_beech: { wood: '#B8844F', woodDark: '#8B5A2B', brass: '#D4A24C', iron: '#363D47', ceramic: '#FFF6E5', canvas: '#F5EFE2', glow: '#FF9E2C' },
        walnut_atelier: { wood: '#6E4726', woodDark: '#4D3018', brass: '#D8AA54', iron: '#2B3038', ceramic: '#3A6B7C', canvas: '#F2EBD9', glow: '#FFAE42' },
        gallery_birch: { wood: '#D8BC94', woodDark: '#A6875D', brass: '#B8C4D0', iron: '#3E4652', ceramic: '#E36B5B', canvas: '#FAF7F0', glow: '#FFE89E' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_beech;
    const glowHex = resolveHex(accentColor, pal.glow);

    const frontFootZ = 0.24 * S;
    const crownY = 1.60 * S;
    const crownZ = -0.10 * S;
    const tiltRad = Math.atan2(frontFootZ - crownZ, crownY);
    const cosT = Math.cos(tiltRad);
    const sinT = Math.sin(tiltRad);
    const ledgeY = 0.76 * S;
    const ledgePlaneZ = frontFootZ - (ledgeY / crownY) * (frontFootZ - crownZ);

    const L = strictLayout({
        S,
        easelW: easelWidth * S,
        footHalfW: easelWidth * 0.45 * S,
        topHalfW: 0.064 * S,
        frontFootZ,
        rearFootZ: -0.50 * S,
        crownY,
        crownZ,
        mastTopY: 1.72 * S,
        tiltRad,
        cosT,
        sinT,
        legW: 0.042 * S,
        legD: 0.036 * S,
        ledgeY,
        ledgeThick: 0.032 * S,
        ledgeD: 0.175 * S,
        ledgePlaneZ,
        ledgeCenterZ: ledgePlaneZ + 0.072 * S,
        ledgeTopY: ledgeY + 0.016 * S,
        drawerW: easelWidth * 0.56 * S,
        drawerH: 0.078 * S,
        drawerD: 0.145 * S,
        drawerStroke: 0.115 * S,
        canvasW: easelWidth * 0.84 * S,
        canvasH: 0.68 * S,
        canvasD: 0.032 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const evalPlaneZ = (y) => L.frontFootZ - (y / L.crownY) * (L.frontFootZ - L.crownZ);
    const evalLegX = (y) => L.footHalfW - (y / L.crownY) * (L.footHalfW - L.topHalfW);

    const matWood = makeMat('mat_easel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_easel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matBrass = makeMat('mat_easel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_easel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matRubber = makeMat('mat_easel_rubber', 'secondary_trim', { color: '#282C33', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matCanvas = makeMat('mat_easel_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth' });
    const matCeramic = makeMat('mat_easel_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.18, metalness: 0.04 });
    const matPaintRed = makeMat('mat_paint_red', 'secondary_trim', { color: '#D9434E', roughness: 0.16, metalness: 0.04 });
    const matPaintBlue = makeMat('mat_paint_blue', 'secondary_trim', { color: '#2F6FD6', roughness: 0.16, metalness: 0.04 });
    const matPaintYellow = makeMat('mat_paint_yellow', 'secondary_trim', { color: '#F2C14E', roughness: 0.16, metalness: 0.04 });
    const matPaintGreen = makeMat('mat_paint_green', 'secondary_trim', { color: '#3B8C5A', roughness: 0.16, metalness: 0.04 });
    const matPaintWhite = makeMat('mat_paint_white', 'secondary_trim', { color: '#FAF6EE', roughness: 0.18, metalness: 0.02 });
    const matGlow = makeMat('mat_easel_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPaintingDecal = makeCanvasDecal('mat_easel_painting_decal', (ctx, w, h) => {
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
        sky.addColorStop(0, '#2B5B84');
        sky.addColorStop(0.55, '#E38B59');
        sky.addColorStop(1, '#F9D276');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#FFF4C2';
        ctx.beginPath();
        ctx.arc(w * 0.66, h * 0.34, w * 0.11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3B4D73';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.56);
        ctx.quadraticCurveTo(w * 0.24, h * 0.36, w * 0.50, h * 0.54);
        ctx.quadraticCurveTo(w * 0.78, h * 0.38, w, h * 0.52);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2A7A8C';
        ctx.fillRect(0, h * 0.58, w, h * 0.42);

        ctx.fillStyle = '#F7C96E';
        for (let i = 0; i < 6; i++) {
            const rw = w * (0.20 - i * 0.022);
            ctx.fillRect(w * 0.66 - rw * 0.5, h * (0.62 + i * 0.048), rw, h * 0.018);
        }

        ctx.fillStyle = '#2E6F40';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.72);
        ctx.quadraticCurveTo(w * 0.22, h * 0.64, w * 0.44, h * 0.84);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.38, h * 0.68);
        ctx.lineTo(w * 0.44, h * 0.52);
        ctx.lineTo(w * 0.47, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#6E4726';
        ctx.fillRect(w * 0.36, h * 0.68, w * 0.13, h * 0.032);

        ctx.strokeStyle = 'rgba(255,246,229,0.28)';
        ctx.lineWidth = 5;
        for (let i = 0; i < 14; i++) {
            const bx = (i * 73) % (w - 80) + 20;
            const by = (i * 59) % (h - 60) + 20;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + 42, by - 6);
            ctx.stroke();
        }

        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'italic bold 22px Georgia, serif';
        ctx.textAlign = 'right';
        ctx.fillText('Atelier No.7', w - 22, h - 22, w * 0.45);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_beech;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_easel_wood) matByName.mat_easel_wood.color.set(p.wood);
        if (matByName.mat_easel_wood_dark) matByName.mat_easel_wood_dark.color.set(p.woodDark);
        if (matByName.mat_easel_brass) matByName.mat_easel_brass.color.set(p.brass);
        if (matByName.mat_easel_iron) matByName.mat_easel_iron.color.set(p.iron);
        if (matByName.mat_easel_ceramic) matByName.mat_easel_ceramic.color.set(p.ceramic);
        if (matByName.mat_easel_canvas) matByName.mat_easel_canvas.color.set(p.canvas);
        if (matByName.mat_easel_lamp_glow) {
            matByName.mat_easel_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_easel_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_easel_lamp_glow, g, 1.55);
        }
    });

    const footPadGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.016 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]], 10);
    const ferruleGeo = makeLatheProfile([[0, 0.018 * S], [0.024 * S, 0.018 * S], [0.027 * S, 0.072 * S], [0, 0.072 * S]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pBot = [sgn * L.footHalfW, 0.022 * S, L.frontFootZ];
        const pTop = [sgn * L.topHalfW, L.crownY, L.crownZ];
        const dx = pTop[0] - pBot[0], dy = pTop[1] - pBot[1], dz = pTop[2] - pBot[2];
        const legLen = Math.hypot(dx, dy, dz);
        const legMesh = markNamedPart(makeMesh(`easel_leg_front_${tag}`, makeRoundedBox(L.legW, legLen, L.legD, 0.009 * S, 2, L.smooth), matWood));
        legMesh.position.set((pBot[0] + pTop[0]) * 0.5, (pBot[1] + pTop[1]) * 0.5, (pBot[2] + pTop[2]) * 0.5);
        const dir = new THREE.Vector3(dx, dy, dz).normalize();
        legMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

        const pad = makeMesh(`easel_foot_pad_${tag}`, footPadGeo, matRubber);
        pad.position.set(pBot[0], 0, pBot[2]);
        const fer = makeMesh(`easel_foot_ferrule_${tag}`, ferruleGeo, matBrass);
        fer.position.set(pBot[0], 0, pBot[2]);
        animGroup.add(legMesh, pad, fer);
    }

    const crownBlock = markNamedPart(makeMesh('easel_crown_block', bakeConvexEdgeHighlight(makeRoundedBox(L.topHalfW * 2.85, 0.095 * S, 0.068 * S, 0.012 * S, 2, L.smooth)), matWoodDark));
    crownBlock.position.set(0, L.crownY - 0.02 * S, L.crownZ);
    crownBlock.rotation.x = -L.tiltRad;
    animGroup.add(crownBlock);

    for (const yFrac of [0.22, 0.72]) {
        const barY = L.crownY * yFrac;
        const barZ = evalPlaneZ(barY);
        const barW = evalLegX(barY) * 2 + 0.02 * S;
        const bar = markNamedPart(makeMesh(`easel_crossbar_${yFrac < 0.5 ? 'low' : 'upper'}`, makeRoundedBox(barW, 0.044 * S, 0.030 * S, 0.008 * S, 2, L.smooth), matWoodDark));
        bar.position.set(0, barY, barZ);
        bar.rotation.x = -L.tiltRad;
        animGroup.add(bar);
    }

    const mastBotY = L.crownY * 0.21;
    const mastBotZ = evalPlaneZ(mastBotY);
    const mastTopZ = evalPlaneZ(L.mastTopY);
    const mastLen = Math.hypot(L.mastTopY - mastBotY, mastTopZ - mastBotZ);
    const centerMast = markNamedPart(makeMesh('easel_center_mast', makeRoundedBox(0.056 * S, mastLen, 0.034 * S, 0.008 * S, 2, L.smooth), matWood));
    centerMast.position.set(0, (mastBotY + L.mastTopY) * 0.5, (mastBotZ + mastTopZ) * 0.5);
    centerMast.rotation.x = -L.tiltRad;
    animGroup.add(centerMast);

    const ratchetTrack = makeMesh('easel_ratchet_track', makeRoundedBox(0.020 * S, mastLen * 0.68, 0.010 * S, 0.003 * S, 1, 2.5), matIron);
    ratchetTrack.position.set(0, (mastBotY + L.mastTopY) * 0.52, (mastBotZ + mastTopZ) * 0.52 - 0.018 * S);
    ratchetTrack.rotation.x = -L.tiltRad;
    animGroup.add(ratchetTrack);

    const rearHingePos = [0, L.crownY - 0.045 * S, L.crownZ - 0.036 * S];
    const rearLegPivot = markNamedPart(mountPivotAtLocal('rear_leg_pivot', animGroup, rearHingePos, {
        role: 'hinge_support', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-24, 18] }
    }));
    const hingeKnuckle = makeMesh('easel_rear_hinge_knuckle', makeLatheProfile([[0, -0.042 * S], [0.014 * S, -0.042 * S], [0.014 * S, 0.042 * S], [0, 0.042 * S]], 10), matBrass);
    hingeKnuckle.rotation.z = Math.PI * 0.5;
    rearLegPivot.add(hingeKnuckle);

    for (const sgn of [-1, 1]) {
        const plate = makeMesh(`easel_hinge_plate_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.068 * S, 0.052 * S, 0.003 * S, 1, 2.5)), matBrass);
        plate.position.set(sgn * 0.026 * S, 0, 0.004 * S);
        rearLegPivot.add(plate);
    }

    const rearLocalEnd = [0, 0.022 * S - rearHingePos[1], L.rearFootZ - rearHingePos[2]];
    const rearLen = Math.hypot(rearLocalEnd[1], rearLocalEnd[2]);
    const rearLeg = markNamedPart(makeMesh('easel_leg_rear', makeRoundedBox(L.legW * 0.96, rearLen, L.legD * 0.96, 0.009 * S, 2, L.smooth), matWood));
    rearLeg.position.set(0, rearLocalEnd[1] * 0.5, rearLocalEnd[2] * 0.5);
    const rearDir = new THREE.Vector3(0, rearLocalEnd[1], rearLocalEnd[2]).normalize();
    rearLeg.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), rearDir);
    const rearPad = makeMesh('easel_foot_pad_rear', footPadGeo, matRubber);
    rearPad.position.set(0, -rearHingePos[1], rearLocalEnd[2]);
    const rearFer = makeMesh('easel_foot_ferrule_rear', ferruleGeo, matBrass);
    rearFer.position.set(0, -rearHingePos[1], rearLocalEnd[2]);
    rearLegPivot.add(rearLeg, rearPad, rearFer);

    const stayLowY = L.crownY * 0.22;
    const stayFrontPt = [0, stayLowY, evalPlaneZ(stayLowY) - 0.014 * S];
    const stayRearT = 0.72;
    const stayRearPt = [0, rearHingePos[1] + rearLocalEnd[1] * stayRearT, rearHingePos[2] + rearLocalEnd[2] * stayRearT];
    makeStrutBetween('easel_rear_stay_brace', stayFrontPt, stayRearPt, [0.010 * S, 0.010 * S], matBrass, { parent: animGroup, embed: 0.018 * S });
    const stayKnob = makeMesh('easel_rear_stay_wingnut', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matBrass);
    stayKnob.position.set(0, stayRearPt[1], stayRearPt[2] - 0.024 * S);
    animGroup.add(stayKnob);

    footPadGeo.dispose();
    ferruleGeo.dispose();

    const mainLedge = markNamedPart(makeMesh('easel_supply_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.easelW, L.ledgeThick, L.ledgeD, 0.010 * S, 2, L.smooth)), matWood));
    mainLedge.position.set(0, L.ledgeY, L.ledgeCenterZ);
    const ledgeLip = makeMesh('easel_ledge_front_lip', makeRoundedBox(L.easelW, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.5), matWoodDark);
    ledgeLip.position.set(0, L.ledgeTopY + 0.008 * S, L.ledgeCenterZ + L.ledgeD * 0.5 - 0.010 * S);
    animGroup.add(mainLedge, ledgeLip);

    for (const sgn of [-1, 1]) {
        const cx = sgn * evalLegX(L.ledgeY - 0.05 * S);
        const corbel = makeMesh(`easel_ledge_corbel_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.082 * S, 0.105 * S, 0.007 * S, 1, 2.5), matWoodDark);
        corbel.position.set(cx, L.ledgeY - 0.045 * S, L.ledgePlaneZ + 0.042 * S);
        animGroup.add(corbel);
    }

    const housingY = L.ledgeY - L.ledgeThick * 0.5 - L.drawerH * 0.5 - 0.006 * S;
    const drawerHousing = markNamedPart(makeMesh('easel_drawer_housing', makeRecessedPanel(L.drawerW + 0.032 * S, L.drawerH + 0.022 * S, L.drawerD + 0.016 * S, 0.016 * S, L.drawerD * 0.88, 0.006 * S, { upAxis: '+z' }), matWoodDark));
    drawerHousing.position.set(0, housingY, L.ledgeCenterZ - 0.004 * S);
    animGroup.add(drawerHousing);

    const drawerFrontZ = L.ledgeCenterZ + L.drawerD * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, housingY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('easel_drawer_box', makeRecessedPanel(L.drawerW - 0.006 * S, L.drawerH - 0.006 * S, L.drawerD - 0.008 * S, 0.014 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -(L.drawerD - 0.008 * S) * 0.5);
    const drawerFront = makeMesh('easel_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('easel_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const tubeGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.013 * S, 0.055 * S], [0.007 * S, 0.070 * S], [0.006 * S, 0.082 * S], [0, 0.082 * S]], 8);
    const drawerTubeMats = [matPaintRed, matPaintBlue, matPaintYellow];
    for (let i = 0; i < 3; i++) {
        const tx = (-0.065 + i * 0.065) * S;
        const tube = makeMesh(`easel_drawer_tube_${i + 1}`, tubeGeo, drawerTubeMats[i]);
        tube.position.set(tx, -0.012 * S, -L.drawerD * 0.52);
        tube.rotation.set(Math.PI * 0.5, 0, (rand() - 0.5) * 0.16);
        drawerOff.add(tube);
    }

    const clampY = hasCanvasAndPalette ? (L.ledgeTopY + L.canvasH * L.cosT + 0.024 * S) : (L.crownY - 0.18 * S);
    const clampZ = evalPlaneZ(clampY);
    const topClamp = markNamedPart(makeMesh('easel_top_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.066 * S, 0.008 * S, 2, L.smooth)), matWoodDark));
    topClamp.position.set(0, clampY, clampZ + 0.022 * S);
    topClamp.rotation.x = -L.tiltRad;
    const clampKnob = makeMesh('easel_clamp_wingnut', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matBrass);
    clampKnob.position.set(0, clampY + 0.005 * S, clampZ - 0.032 * S);
    clampKnob.rotation.x = -L.tiltRad;
    animGroup.add(topClamp, clampKnob);

    if (hasCanvasAndPalette) {
        const canvasGroup = markNamedPart(K.makeGroup('easel_canvas_assembly'));
        canvasGroup.position.set(0, L.ledgeTopY + 0.004 * S, L.ledgePlaneZ + 0.022 * S);
        canvasGroup.rotation.x = -L.tiltRad;
        animGroup.add(canvasGroup);

        const canvasBody = markNamedPart(makeMesh('easel_canvas_body', makeRoundedBox(L.canvasW, L.canvasH, L.canvasD, 0.008 * S, 2, 2.5), matCanvas));
        canvasBody.position.set(0, L.canvasH * 0.5, L.canvasD * 0.5);
        canvasGroup.add(canvasBody);

        mountSurfaceDecal('easel_canvas_artwork', canvasBody, matPaintingDecal, [L.canvasW * 0.92, L.canvasH * 0.92], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: canvasGroup
        });

        const barThick = 0.024 * S;
        for (const sgn of [-1, 1]) {
            const vBar = makeMesh(`easel_stretcher_v_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(barThick, L.canvasH - 0.03 * S, 0.014 * S, 0.003 * S, 1, 2.5), matWood);
            vBar.position.set(sgn * (L.canvasW * 0.5 - barThick * 0.7), L.canvasH * 0.5, -0.003 * S);
            const hBar = makeMesh(`easel_stretcher_h_${sgn > 0 ? 't' : 'b'}`, makeRoundedBox(L.canvasW - barThick * 2.2, barThick, 0.014 * S, 0.003 * S, 1, 2.5), matWood);
            hBar.position.set(0, L.canvasH * 0.5 + sgn * (L.canvasH * 0.5 - barThick * 0.7), -0.003 * S);
            canvasGroup.add(vBar, hBar);
        }

        const palPts = [
            [-0.10 * S, -0.04 * S], [-0.08 * S, 0.06 * S], [0.0 * S, 0.085 * S],
            [0.095 * S, 0.065 * S], [0.115 * S, -0.01 * S], [0.065 * S, -0.075 * S],
            [0.01 * S, -0.045 * S], [-0.045 * S, -0.072 * S]
        ];
        const thumbHole = [
            [-0.060 * S, -0.025 * S], [-0.042 * S, -0.025 * S],
            [-0.042 * S, -0.007 * S], [-0.060 * S, -0.007 * S]
        ];
        const paletteGeo = makeBeveledExtrude(palPts, 0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.016 * S, holes: [thumbHole] });
        const paletteMesh = markNamedPart(makeMesh('easel_artist_palette', paletteGeo, matWood));
        const palX = L.easelW * 0.30;
        const palZ = L.ledgeCenterZ + 0.024 * S;
        paletteMesh.position.set(palX, L.ledgeTopY + 0.006 * S, palZ);
        paletteMesh.rotation.y = -0.35;
        animGroup.add(paletteMesh);

        const dabGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const dabMats = [matPaintRed, matPaintYellow, matPaintBlue, matPaintGreen, matPaintWhite];
        const dabOffsets = [[-0.055, 0.032], [-0.010, 0.050], [0.038, 0.046], [0.072, 0.015], [0.052, -0.032]];
        for (let i = 0; i < dabMats.length; i++) {
            const dab = makeMesh(`easel_palette_dab_${i + 1}`, dabGeo, dabMats[i]);
            dab.scale.set(1.15, 0.42, 1.0);
            dab.position.set(dabOffsets[i][0] * S, 0.011 * S, dabOffsets[i][1] * S);
            paletteMesh.add(dab);
        }
        dabGeo.dispose();

        const jarX = -L.easelW * 0.34;
        const jarZ = L.ledgeCenterZ + 0.016 * S;
        const jarGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.036 * S, 0.030 * S], [0.032 * S, 0.088 * S],
            [0.035 * S, 0.098 * S], [0.027 * S, 0.098 * S], [0.025 * S, 0.020 * S], [0, 0.020 * S]
        ], 12);
        const brushJar = markNamedPart(makeMesh('easel_brush_jar', jarGeo, matCeramic));
        brushJar.position.set(jarX, L.ledgeTopY - 0.002 * S, jarZ);
        animGroup.add(brushJar);
        jarGeo.dispose();

        const brushHandleGeo = makeLatheProfile([[0, 0], [0.003 * S, 0], [0.0055 * S, 0.14 * S], [0.0048 * S, 0.175 * S], [0, 0.175 * S]], 6);
        const brushTipGeo = makeLatheProfile([[0, 0], [0.0052 * S, 0], [0.0062 * S, 0.016 * S], [0.0015 * S, 0.034 * S], [0, 0.034 * S]], 6);
        const brushTilts = [[-0.14, 0.18], [0.08, -0.16], [0.16, 0.10]];
        const brushColors = [matWoodDark, matPaintBlue, matPaintRed];
        for (let i = 0; i < 3; i++) {
            const bGrp = K.makeGroup(`easel_brush_${i + 1}`);
            bGrp.position.set(jarX + (i - 1) * 0.010 * S, L.ledgeTopY + 0.018 * S, jarZ + (i === 1 ? 0.008 * S : -0.005 * S));
            bGrp.rotation.set(brushTilts[i][0] + (rand() - 0.5) * 0.04, 0, brushTilts[i][1] + (rand() - 0.5) * 0.04);
            const handle = makeMesh(`easel_brush_handle_${i + 1}`, brushHandleGeo, brushColors[i]);
            const tip = makeMesh(`easel_brush_tip_${i + 1}`, brushTipGeo, matIron);
            tip.position.set(0, 0.172 * S, 0);
            bGrp.add(handle, tip);
            animGroup.add(bGrp);
        }
        brushHandleGeo.dispose();
        brushTipGeo.dispose();

        for (let i = 0; i < 2; i++) {
            const ledgeTube = makeMesh(`easel_ledge_tube_${i + 1}`, tubeGeo, i === 0 ? matPaintGreen : matPaintYellow);
            ledgeTube.position.set(-L.easelW * 0.12 + i * 0.085 * S, L.ledgeTopY + 0.012 * S, L.ledgeCenterZ + 0.035 * S);
            ledgeTube.rotation.set(Math.PI * 0.5, 0, 0.38 - i * 0.65);
            animGroup.add(ledgeTube);
        }
    }
    tubeGeo.dispose();

    const lampMountY = L.mastTopY - 0.035 * S;
    const lampMountZ = evalPlaneZ(lampMountY);
    const lampClamp = markNamedPart(makeMesh('easel_lamp_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.042 * S, 0.056 * S, 0.008 * S, 1, 2.5)), matIron));
    lampClamp.position.set(0, lampMountY, lampMountZ);
    lampClamp.rotation.x = -L.tiltRad;
    animGroup.add(lampClamp);

    const neckPts = [
        [0, lampMountY + 0.012 * S, lampMountZ + 0.015 * S],
        [0, lampMountY + 0.13 * S, lampMountZ + 0.07 * S],
        [0, lampMountY + 0.15 * S, lampMountZ + 0.21 * S],
        [0, lampMountY + 0.085 * S, lampMountZ + 0.275 * S]
    ];
    const lampNeck = makeMesh('easel_lamp_gooseneck', makeTaperedTube(neckPts, 0.0085 * S, 12, 8), matBrass);
    animGroup.add(lampNeck);

    const shadeGeo = makeLatheProfile([
        [0, 0.082 * S], [0.022 * S, 0.082 * S], [0.068 * S, 0],
        [0.060 * S, 0], [0.018 * S, 0.072 * S], [0, 0.072 * S]
    ], 14);
    const lampShade = markNamedPart(makeMesh('easel_lamp_shade', shadeGeo, matIron));
    lampShade.position.set(0, lampMountY + 0.022 * S, lampMountZ + 0.275 * S);
    lampShade.rotation.x = 0.42;
    const lampBulb = makeMesh('easel_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    lampBulb.position.set(0, lampMountY + 0.038 * S, lampMountZ + 0.268 * S);
    animGroup.add(lampShade, lampBulb);
    shadeGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.ledgeTopY, L.ledgeCenterZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.010 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.easelW * 0.30, L.ledgeTopY, L.ledgeCenterZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_easel_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}