// Asset: office_monitor_stand | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'office_monitor_stand',
    name: 'Office Monitor Stand',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.44, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monitor_riser', 'openable_drawer', 'surface_placement', 'cable_management'],
    sceneTags: ['monitor_stand', 'desk_riser', 'office', 'ergonomic', 'workstation', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_aluminum', options: ['walnut_aluminum', 'matte_obsidian', 'nordic_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.64, min: 0.50, max: 0.86, step: 0.06 },
        accessoryKit: { type: 'select', group: 'structure', default: 'full_pro', options: ['full_pro', 'usb_only', 'minimal'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Pro Riser', values: { colorway: 'walnut_aluminum', accentColor: '', widthSpan: 0.64, accessoryKit: 'full_pro', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Birch Stand', values: { colorway: 'nordic_birch', accentColor: '', widthSpan: 0.50, accessoryKit: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Ultrawide Studio Dock', values: { colorway: 'matte_obsidian', accentColor: '', widthSpan: 0.86, accessoryKit: 'full_pro', openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Late Night Desk Glow', values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', widthSpan: 0.68, accessoryKit: 'full_pro', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic USB Workstation', values: { colorway: 'nordic_birch', accentColor: '#FF9E2C', widthSpan: 0.74, accessoryKit: 'usb_only', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'ultrawide_office_monitor', 'mechanical_desk_keyboard', 'articulated_task_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_aluminum', 'matte_obsidian', 'nordic_birch'], 'walnut_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.50, 0.86, 0.64);
    const accessoryKit = pick(options.accessoryKit, ['full_pro', 'usb_only', 'minimal'], 'full_pro');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, accessoryKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_aluminum: { deck: '#7C512E', pad: '#2E3A38', metal: '#C4CED8', dark: '#313742', rubber: '#22262C', note: '#F2DC88', glow: '#FF9E2C' },
        matte_obsidian: { deck: '#363C46', pad: '#252A32', metal: '#A8B4C2', dark: '#1F232A', rubber: '#181B20', note: '#7FD1E8', glow: '#00E5FF' },
        nordic_birch: { deck: '#D9BC92', pad: '#3E5C76', metal: '#CFD7E0', dark: '#4A5362', rubber: '#333942', note: '#FFE8B6', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_aluminum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasUsbHub = accessoryKit === 'full_pro' || accessoryKit === 'usb_only';
    const hasPhoneDock = accessoryKit === 'full_pro';

    const standW = widthSpan * S;
    const standD = 0.26 * S;
    const standH = 0.118 * S;
    const legThick = 0.026 * S;
    const legInset = 0.018 * S;
    const innerW = standW - 2 * (legThick + legInset);
    const drawerW = Math.min(0.28 * S, innerW * 0.52);

    const L = strictLayout({
        S, standW, standD, standH,
        topThick: 0.024 * S,
        collarH: 0.012 * S,
        footH: 0.009 * S,
        legThick, legInset, innerW,
        legX: standW * 0.5 - legThick * 0.5 - legInset,
        shelfY: 0.036 * S,
        shelfThick: 0.012 * S,
        drawerW,
        drawerH: 0.042 * S,
        drawerD: 0.185 * S,
        drawerStroke: 0.135 * S,
        drawerX: hasUsbHub ? -innerW * 0.15 : 0,
        hubW: 0.112 * S,
        hubH: 0.036 * S,
        hubD: 0.095 * S,
        hubX: innerW * 0.30,
        rPuck: 0.026 * S,
        rBolt: 0.0055 * S,
        rPen: 0.0055 * S,
        smooth: roleProfile.smoothness || 2.55
    });

    const matDeck = makeMat('mat_stand_deck', 'wood_natural', { color: pal.deck, roughness: 0.72, metalness: 0.02 });
    const matPad = makeMat('mat_stand_pad', 'secondary_trim', { color: pal.pad, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matMetal = makeMat('mat_stand_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matDark = makeMat('mat_stand_dark', 'metal_hardware', { color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.0, microKind: 'rubber' });
    const matNote = makeMat('mat_stand_note', 'cloth_accent', { color: pal.note, roughness: 0.84, metalness: 0.0, microKind: 'cloth' });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const brandDecalMat = makeCanvasDecal('mat_stand_brand_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C4CED8';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERGO·PRO', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });

    const usbDecalMat = makeCanvasDecal('mat_usb_hub_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4DCE6';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('USB-C   3.2   PD', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.2 });

    const qiDecalMat = makeCanvasDecal('mat_qi_puck_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252C36';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#A8B8C8';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6F0FA';
        ctx.beginPath();
        ctx.moveTo(w * 0.54, h * 0.28);
        ctx.lineTo(w * 0.38, h * 0.53);
        ctx.lineTo(w * 0.50, h * 0.53);
        ctx.lineTo(w * 0.46, h * 0.72);
        ctx.lineTo(w * 0.62, h * 0.47);
        ctx.lineTo(w * 0.50, h * 0.47);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_aluminum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_deck) matByName.mat_stand_deck.color.set(p.deck);
        if (matByName.mat_stand_pad) matByName.mat_stand_pad.color.set(p.pad);
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
        if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.dark);
        if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
        if (matByName.mat_stand_note) matByName.mat_stand_note.color.set(p.note);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.22);
            setNightEmissive(matByName.mat_stand_glow, g, 1.45);
        }
    });

    const topDeckY = L.standH - L.topThick * 0.5;
    const topDeck = markNamedPart(makeMesh(
        'stand_top_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.topThick, L.standD, 0.010 * S, 2, L.smooth)),
        matDeck
    ));
    topDeck.position.set(0, topDeckY, 0);
    animGroup.add(topDeck);

    const topCollar = makeMesh(
        'stand_top_trim_collar',
        makeRoundedBox(L.standW - 0.028 * S, L.collarH, L.standD - 0.028 * S, 0.005 * S, 1, 2.6),
        matMetal
    );
    topCollar.position.set(0, L.standH - L.topThick - L.collarH * 0.5 + 0.004 * S, 0);
    animGroup.add(topCollar);

    const padMesh = markNamedPart(makeMesh(
        'stand_monitor_pad',
        makeRoundedBox(L.standW * 0.62, 0.006 * S, L.standD * 0.54, 0.003 * S, 1, 2.5),
        matPad
    ));
    padMesh.position.set(0, L.standH + 0.003 * S, -0.016 * S);
    animGroup.add(padMesh);

    const penGroove = makeMesh(
        'stand_pen_groove',
        makeRecessedPanel(L.standW * 0.32, 0.009 * S, 0.030 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' }),
        matDark
    );
    penGroove.position.set(-L.standW * 0.14, L.standH + 0.002 * S, L.standD * 0.34);
    animGroup.add(penGroove);

    const brandBadge = makeMesh(
        'stand_brand_badge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.6)),
        matMetal
    );
    mountOnBounds(brandBadge, topDeck, '+z', 0.002 * S, [-L.standW * 0.36, 0, 0], animGroup);
    mountSurfaceDecal('stand_brand_decal', brandBadge, brandDecalMat, [0.048 * S, 0.011 * S], { face: '+z', surfaceOffset: 0.0035 * S });

    const legH = L.standH - L.topThick - L.footH + 0.008 * S;
    const legHalfD = L.standD * 0.43;
    const legProfile = [
        [-legHalfD, 0],
        [legHalfD, 0],
        [legHalfD * 0.92, legH * 0.22],
        [legHalfD * 0.80, legH * 0.55],
        [legHalfD * 0.94, legH],
        [-legHalfD * 0.94, legH],
        [-legHalfD * 0.84, legH * 0.50]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legProfile, L.legThick, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2 }));
    const footGeo = makeRoundedBox(L.legThick + 0.006 * S, L.footH, L.standD * 0.84, 0.003 * S, 1, 2.5);
    const inlayGeo = makeRoundedBox(0.006 * S, legH * 0.62, L.standD * 0.52, 0.002 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legX;
        const legMesh = markNamedPart(makeMesh(`stand_leg_${tag}`, legGeo, matDark));
        legMesh.position.set(lx, L.footH, 0);
        const footMesh = makeMesh(`stand_foot_pad_${tag}`, footGeo, matRubber);
        footMesh.position.set(lx, L.footH * 0.5, 0);
        const inlayMesh = makeMesh(`stand_leg_inlay_${tag}`, inlayGeo, matMetal);
        inlayMesh.position.set(lx + sgn * (L.legThick * 0.5 + 0.001 * S), L.footH + legH * 0.48, 0);
        animGroup.add(legMesh, footMesh, inlayMesh);
    }
    legGeo.dispose(); footGeo.dispose(); inlayGeo.dispose();

    const lowerShelf = markNamedPart(makeMesh(
        'stand_lower_shelf',
        makeRoundedBox(L.innerW + 0.022 * S, L.shelfThick, L.standD * 0.72, 0.004 * S, 1, 2.6),
        matMetal
    ));
    lowerShelf.position.set(0, L.shelfY, -0.006 * S);
    animGroup.add(lowerShelf);

    const rearSpine = markNamedPart(makeMesh(
        'stand_rear_spine',
        makeRecessedPanel(L.innerW + 0.018 * S, L.standH - L.topThick - L.shelfY + 0.006 * S, 0.024 * S, 0.012 * S, 0.012 * S, 0.003 * S, { upAxis: '-z' }),
        matDark
    ));
    rearSpine.position.set(0, (L.standH - L.topThick + L.shelfY) * 0.5, -L.standD * 0.37);
    animGroup.add(rearSpine);

    const clipGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    const clipXs = [-L.innerW * 0.28, 0, L.innerW * 0.28];
    for (let i = 0; i < clipXs.length; i++) {
        const clip = makeMesh(`stand_cable_clip_${i + 1}`, clipGeo, matRubber);
        clip.position.set(clipXs[i], L.shelfY + 0.024 * S, -L.standD * 0.43);
        animGroup.add(clip);
    }
    clipGeo.dispose();

    const biasLed = makeMesh(
        'stand_rear_bias_led',
        makeRoundedBox(L.innerW * 0.68, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4),
        matGlow, false
    );
    biasLed.position.set(0, L.standH - L.topThick - 0.005 * S, -L.standD * 0.44);
    animGroup.add(biasLed);

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.005 * S], [0, 0.005 * S]], 6);
    for (const sgn of [-1, 1]) {
        const bolt = makeMesh(`stand_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
        bolt.rotation.x = -Math.PI * 0.5;
        bolt.position.set(sgn * L.legX, L.standH - L.topThick - 0.028 * S, -L.standD * 0.39);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const drawerCenterY = L.shelfY + L.shelfThick * 0.5 + L.drawerH * 0.5 + 0.004 * S;
    const railGeo = makeRoundedBox(0.008 * S, 0.012 * S, L.drawerD * 0.92, 0.002 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`stand_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matMetal);
        rail.position.set(L.drawerX + sgn * (L.drawerW * 0.5 + 0.006 * S), drawerCenterY, -0.004 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.drawerX, drawerCenterY, L.standD * 0.36], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.010 * S, L.drawerH * 0.72, 0.003 * S, { upAxis: '+y' }),
        matDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.010 * S, L.drawerH + 0.004 * S, 0.014 * S, 0.004 * S, 2, 2.5)),
        matDeck
    );
    drawerFront.position.set(0, 0, 0.005 * S);

    const drawerPull = makeMesh(
        'drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.38, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6)),
        matMetal
    );
    drawerPull.position.set(0, 0.002 * S, 0.017 * S);

    const drawerDivider = makeMesh(
        'drawer_divider',
        makeRoundedBox(0.006 * S, L.drawerH * 0.62, L.drawerD - 0.024 * S, 0.002 * S, 1, 2.5),
        matMetal
    );
    drawerDivider.position.set(0.022 * S, -0.002 * S, -L.drawerD * 0.5);

    const penGeo = makeLatheProfile([[0, 0], [L.rPen * 0.4, 0.012 * S], [L.rPen, 0.028 * S], [L.rPen, 0.135 * S], [0, 0.138 * S]], 8);
    const drawerPen = makeMesh('drawer_stylus', penGeo, matMetal);
    drawerPen.rotation.set(Math.PI * 0.5, 0, 0.08);
    drawerPen.position.set(-L.drawerW * 0.22, -L.drawerH * 0.16, -L.drawerD * 0.84);
    penGeo.dispose();

    const drawerNote = makeMesh(
        'drawer_notepad',
        makeRoundedBox(0.068 * S, 0.012 * S, 0.068 * S, 0.002 * S, 1, 2.5),
        matNote
    );
    drawerNote.rotation.y = -0.06;
    drawerNote.position.set(L.drawerW * 0.26, -L.drawerH * 0.18, -L.drawerD * 0.48);

    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerDivider, drawerPen, drawerNote);

    if (hasUsbHub) {
        const hubY = L.shelfY + L.shelfThick * 0.5 + L.hubH * 0.5 + 0.004 * S;
        const hubZ = L.standD * 0.19;
        const hubHousing = markNamedPart(makeMesh(
            'usb_hub_housing',
            makeRecessedPanel(L.hubW, L.hubH, L.hubD, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }),
            matMetal
        ));
        hubHousing.position.set(L.hubX, hubY, hubZ);
        animGroup.add(hubHousing);

        const portGeo = makeRoundedBox(0.016 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
        for (let i = 0; i < 3; i++) {
            const px = L.hubX + (i - 1) * 0.026 * S;
            const port = makeMesh(`usb_port_${i + 1}`, portGeo, matRubber);
            port.position.set(px, hubY - 0.003 * S, hubZ + L.hubD * 0.5 - 0.004 * S);
            animGroup.add(port);
        }
        portGeo.dispose();

        const hubLed = makeMesh('usb_hub_led', new THREE.SphereGeometry(0.0035 * S, 8, 6), matGlow, false);
        hubLed.position.set(L.hubX + L.hubW * 0.36, hubY + 0.007 * S, hubZ + L.hubD * 0.5 - 0.001 * S);
        animGroup.add(hubLed);

        mountSurfaceDecal('usb_hub_decal', hubHousing, usbDecalMat, [L.hubW * 0.72, 0.010 * S], {
            face: '+y', surfaceOffset: 0.003 * S, offsetUV: [0, -0.022 * S]
        });

        const glandGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.007 * S, 0.018 * S], [0, 0.018 * S]], 8);
        const rearGland = makeMesh('usb_rear_gland', glandGeo, matRubber);
        rearGland.rotation.x = -Math.PI * 0.5;
        rearGland.position.set(L.hubX, hubY, -L.standD * 0.39);
        animGroup.add(rearGland);
        glandGeo.dispose();
    }

    if (hasPhoneDock) {
        const dockX = L.standW * 0.5 + 0.056 * S;
        const dockY = L.standH * 0.58;
        const dockZ = 0.032 * S;

        makeStrutBetween(
            'phone_dock_arm',
            [L.legX, L.standH * 0.44, 0.018 * S],
            [dockX, dockY - 0.018 * S, dockZ - 0.016 * S],
            0.009 * S, matMetal, { parent: animGroup, embed: 0.014 * S }
        );

        const dockBase = makeMesh(
            'phone_dock_base',
            makeRoundedBox(0.032 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.5),
            matDark
        );
        dockBase.position.set(dockX, dockY - 0.018 * S, dockZ - 0.016 * S);
        animGroup.add(dockBase);

        const dockPivot = markNamedPart(mountPivotAtLocal('phone_dock_pivot', animGroup, [dockX, dockY, dockZ], {
            role: 'dock_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-20, 20] }
        }));
        const dockOff = makeOffsetGroup(dockPivot, 'phone_dock_offset', { rot: [-0.28, -0.18, 0] });

        const cradlePlate = makeMesh(
            'phone_dock_cradle',
            bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.118 * S, 0.012 * S, 0.005 * S, 2, 2.5)),
            matDark
        );
        cradlePlate.position.set(0, 0.014 * S, 0);

        const cradleLip = makeMesh(
            'phone_dock_lip',
            makeRoundedBox(0.072 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.5),
            matMetal
        );
        cradleLip.position.set(0, -0.040 * S, 0.012 * S);

        const puckGeo = makeLatheProfile([[0, 0], [L.rPuck, 0], [L.rPuck, 0.007 * S], [L.rPuck * 0.90, 0.009 * S], [0, 0.009 * S]], 16);
        const qiPuck = makeMesh('phone_dock_puck', puckGeo, matPad);
        qiPuck.rotation.x = Math.PI * 0.5;
        qiPuck.position.set(0, 0.018 * S, 0.006 * S);
        puckGeo.dispose();

        const qiRing = makeMesh('phone_dock_ring_led', new THREE.TorusGeometry(L.rPuck * 1.04, 0.0022 * S, 6, 18), matGlow, false);
        qiRing.position.set(0, 0.018 * S, 0.011 * S);

        dockOff.add(cradlePlate, cradleLip, qiPuck, qiRing);

        mountSurfaceDecal('phone_dock_decal', qiPuck, qiDecalMat, [L.rPuck * 1.72, L.rPuck * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: dockOff
        });
    }

    addSocket('tabletop_center', animGroup, [0, L.standH + 0.006 * S, -0.016 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [0, L.standH + 0.006 * S, -0.016 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_stand_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_stand_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}