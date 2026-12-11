// Asset: cloth_mouse_pad | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Layered woven cloth mouse pad with stitched perimeter hem, anti-slip rubber base, optional ergonomic wrist rest, and anodized USB-C RGB edge controller hub.

export const meta = {
    id: 'cloth_mouse_pad',
    name: 'Cloth Mouse Pad',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement', 'desk_peripheral', 'rgb_accent'],
    sceneTags: ['mousepad', 'desk_mat', 'office', 'tech', 'cloth', 'peripheral', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_topo', options: ['midnight_topo', 'sakura_cream', 'matcha_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.86, step: 0.10 },
        hasWristRest: { type: 'boolean', group: 'structure', default: true },
        hasRgbHub: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Midnight Topo Pro Pad',
            values: { colorway: 'midnight_topo', accentColor: '', padWidth: 0.48, hasWristRest: true, hasRgbHub: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Classic Cloth Pad',
            values: { colorway: 'matcha_studio', accentColor: '', padWidth: 0.36, hasWristRest: false, hasRgbHub: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Extended XL Desk Mat',
            values: { colorway: 'midnight_topo', accentColor: '#FF3B6B', padWidth: 0.86, hasWristRest: true, hasRgbHub: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night RGB Studio Mat',
            values: { colorway: 'midnight_topo', accentColor: '#00E5FF', padWidth: 0.58, hasWristRest: true, hasRgbHub: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sakura Ergonomic Desk Mat',
            values: { colorway: 'sakura_cream', accentColor: '#FF9E2C', padWidth: 0.68, hasWristRest: true, hasRgbHub: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ergonomic_wireless_mouse', 'mechanical_tkl_keyboard', 'golden_artisan_desk', 'studio_monitor_riser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_topo', 'sakura_cream', 'matcha_studio'], 'midnight_topo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padWidth = clamp(options.padWidth, 0.36, 0.86, 0.48);
    const hasWristRest = options.hasWristRest !== undefined ? Boolean(options.hasWristRest) : true;
    const hasRgbHub = options.hasRgbHub !== undefined ? Boolean(options.hasRgbHub) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, padWidth, hasWristRest, hasRgbHub, nightMode, scale: S });

    const PALETTES = {
        midnight_topo: {
            cloth: '#2C333F', rubber: '#1C2027', stitch: '#465062',
            gel: '#353D4B', metal: '#B8C4D0', tag: '#D4A24C',
            artStroke: '#58667D', artAccent: '#00E5FF', glow: '#00E5FF'
        },
        sakura_cream: {
            cloth: '#EDE1D6', rubber: '#3A3234', stitch: '#D98C98',
            gel: '#E4C5C8', metal: '#D4A24C', tag: '#C93B4B',
            artStroke: '#C8A7A1', artAccent: '#C93B4B', glow: '#FF8A80'
        },
        matcha_studio: {
            cloth: '#465E4E', rubber: '#222924', stitch: '#84A38C',
            gel: '#587461', metal: '#C2CDD8', tag: '#D4A24C',
            artStroke: '#73917C', artAccent: '#FF9E2C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_topo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        padW: padWidth * S,
        padD: 0.36 * S,
        baseH: 0.008 * S,
        clothH: 0.008 * S,
        padH: 0.016 * S,
        clothInset: 0.008 * S,
        rCorner: 0.036 * S,
        rHem: 0.0055 * S,
        rLight: 0.0042 * S,
        wristW: Math.min(padWidth * 0.62, 0.34) * S,
        wristD: 0.082 * S,
        wristH: 0.026 * S,
        hubW: 0.072 * S,
        hubH: 0.022 * S,
        hubD: 0.034 * S,
        rCable: 0.0048 * S,
        rLed: 0.0038 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_pad_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStitch = makeMat('mat_pad_stitch', 'primary_surface', {
        color: pal.stitch, roughness: 0.74, metalness: 0.04, microKind: 'cloth'
    });
    const matGel = makeMat('mat_pad_gel', 'cloth_accent', {
        color: pal.gel, roughness: 0.64, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTag = makeMat('mat_pad_tag', 'secondary_trim', {
        color: pal.tag, roughness: 0.78, metalness: 0.04, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_topo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
        if (matByName.mat_pad_cloth) matByName.mat_pad_cloth.color.set(p.cloth);
        if (matByName.mat_pad_stitch) matByName.mat_pad_stitch.color.set(p.stitch);
        if (matByName.mat_pad_gel) matByName.mat_pad_gel.color.set(p.gel);
        if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
        if (matByName.mat_pad_tag) matByName.mat_pad_tag.color.set(p.tag);
        if (matByName.mat_pad_glow) {
            matByName.mat_pad_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_glow, g, 0.28);
            setNightEmissive(matByName.mat_pad_glow, g, 1.45);
        }
    });

    const buildPerimeterLoop = (halfW, halfD, cornerR, yPos, stepsPerCorner = 4) => {
        const pts = [];
        const cr = Math.min(cornerR, halfW * 0.45, halfD * 0.45);
        const corners = [
            { cx: halfW - cr, cz: halfD - cr, a0: 0, a1: Math.PI * 0.5 },
            { cx: -halfW + cr, cz: halfD - cr, a0: Math.PI * 0.5, a1: Math.PI },
            { cx: -halfW + cr, cz: -halfD + cr, a0: Math.PI, a1: Math.PI * 1.5 },
            { cx: halfW - cr, cz: -halfD + cr, a0: Math.PI * 1.5, a1: Math.PI * 2 }
        ];
        for (const c of corners) {
            for (let i = 0; i < stepsPerCorner; i++) {
                const t = i / stepsPerCorner;
                const ang = c.a0 + (c.a1 - c.a0) * t;
                pts.push([c.cx + Math.cos(ang) * cr, yPos, c.cz + Math.sin(ang) * cr]);
            }
        }
        return pts;
    };

    const rubberBase = markNamedPart(makeMesh(
        'pad_rubber_base',
        makeRoundedBox(L.padW, L.baseH, L.padD, Math.min(L.rCorner, L.baseH * 0.48), 2, L.smooth),
        matRubber
    ));
    rubberBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(rubberBase);

    const clothW = L.padW - L.clothInset * 2;
    const clothD = L.padD - L.clothInset * 2;
    const clothMesh = markNamedPart(makeMesh(
        'pad_cloth_surface',
        makeRoundedBox(clothW, L.clothH + 0.002 * S, clothD, Math.min(L.rCorner * 0.85, L.clothH * 0.45), 2, L.smooth),
        matCloth
    ));
    clothMesh.position.set(0, L.baseH + L.clothH * 0.5 - 0.001 * S, 0);
    animGroup.add(clothMesh);

    const matSurfaceArt = makeCanvasDecal('mat_pad_surface_art', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.artStroke;
        ctx2d.lineWidth = 3;
        ctx2d.globalAlpha = 0.55;
        for (let i = 0; i < 6; i++) {
            const rx = w * (0.18 + i * 0.11);
            const ry = h * (0.20 + i * 0.10);
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.72, h * 0.36, rx, ry, -0.25, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.globalAlpha = 0.78;
        ctx2d.strokeStyle = pal.artAccent;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        const cx = w * 0.5;
        const cy = h * 0.48;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 24, cy);
        ctx2d.lineTo(cx + 24, cy);
        ctx2d.moveTo(cx, cy - 24);
        ctx2d.lineTo(cx, cy + 24);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.artAccent;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('GLIDE // PRO', 46, 72, w * 0.45);
    }, { width: 512, height: 384, roughness: 0.88, metalness: 0.02 });

    mountSurfaceDecal('pad_surface_decal', clothMesh, matSurfaceArt, [clothW * 0.88, clothD * 0.84], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hemPts = buildPerimeterLoop(L.padW * 0.5 - L.rHem * 0.35, L.padD * 0.5 - L.rHem * 0.35, L.rCorner * 0.88, L.baseH + L.clothH * 0.42, 4);
    const hemMesh = markNamedPart(makeMesh(
        'pad_perimeter_hem',
        makeTaperedTube(hemPts, L.rHem, 36, 8, { closed: true, profile: 'round' }),
        matStitch
    ));
    animGroup.add(hemMesh);

    const stitchGeoX = makeRoundedBox(0.022 * S, 0.006 * S, 0.011 * S, 0.002 * S, 1, 2.4);
    const stitchGeoZ = makeRoundedBox(0.011 * S, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.4);
    const stitchY = L.baseH + L.clothH * 0.55;
    for (const sz of [-1, 1]) {
        for (const sx of [-0.28, 0.28]) {
            const tag = `${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
            const st = makeMesh(`pad_stitch_band_${tag}`, stitchGeoX, matStitch);
            st.position.set(sx * L.padW, stitchY, sz * (L.padD * 0.5 - 0.002 * S));
            animGroup.add(st);
        }
    }
    for (const sx of [-1, 1]) {
        for (const sz of [-0.24, 0.24]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const st = makeMesh(`pad_stitch_side_${tag}`, stitchGeoZ, matStitch);
            st.position.set(sx * (L.padW * 0.5 - 0.002 * S), stitchY, sz * L.padD);
            animGroup.add(st);
        }
    }
    stitchGeoX.dispose();
    stitchGeoZ.dispose();

    const cornerGripGeo = makeRoundedBox(0.044 * S, 0.005 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.012 * S, 0.020 * S, 0.005 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const gx = sx * (L.padW * 0.5 - 0.032 * S);
            const gz = sz * (L.padD * 0.5 - 0.032 * S);
            const grip = makeMesh(`pad_corner_grip_${tag}`, cornerGripGeo, matRubber);
            grip.position.set(gx, 0.0025 * S, gz);
            const cap = makeMesh(`pad_corner_cap_${tag}`, cornerCapGeo, matStitch);
            cap.position.set(sx * (L.padW * 0.5 - 0.014 * S), L.baseH + 0.002 * S, sz * (L.padD * 0.5 - 0.014 * S));
            animGroup.add(grip, cap);
        }
    }
    cornerGripGeo.dispose();
    cornerCapGeo.dispose();

    const tagX = L.padW * 0.34;
    const tagZ = -L.padD * 0.5 - 0.004 * S;
    const wovenTag = markNamedPart(makeMesh(
        'pad_woven_tag_fold',
        makeRoundedBox(0.044 * S, 0.008 * S, 0.022 * S, 0.003 * S, 2, 2.5),
        matTag
    ));
    wovenTag.position.set(tagX, L.baseH + 0.003 * S, tagZ);
    const tagRivet = makeMesh('pad_woven_tag_rivet', new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.010 * S, 8), matMetal);
    tagRivet.position.set(tagX, L.baseH + 0.0035 * S, tagZ + 0.004 * S);
    animGroup.add(wovenTag, tagRivet);

    const matTagDecal = makeCanvasDecal('mat_pad_tag_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F6F2EA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OP3D', w * 0.5, h * 0.68, w - 24);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('pad_woven_tag_decal', wovenTag, matTagDecal, [0.036 * S, 0.014 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasWristRest) {
        const wristZ = L.padD * 0.5 - L.wristD * 0.5 - 0.014 * S;
        const wristTray = markNamedPart(makeMesh(
            'wrist_rest_base_tray',
            makeRoundedBox(L.wristW, 0.010 * S, L.wristD, 0.012 * S, 2, L.smooth),
            matRubber
        ));
        wristTray.position.set(0, L.padH + 0.003 * S, wristZ);

        const lobeW = L.wristW * 0.44;
        const lobeGeo = makeRoundedBox(lobeW, L.wristH, L.wristD * 0.88, 0.012 * S, 3, 2.25);
        const cushionL = markNamedPart(makeMesh('wrist_rest_cushion_l', lobeGeo, matGel));
        cushionL.position.set(L.wristW * 0.24, L.padH + L.wristH * 0.5 + 0.002 * S, wristZ);
        const cushionR = markNamedPart(makeMesh('wrist_rest_cushion_r', lobeGeo, matGel));
        cushionR.position.set(-L.wristW * 0.24, L.padH + L.wristH * 0.5 + 0.002 * S, wristZ);
        lobeGeo.dispose();

        const bridge = makeMesh(
            'wrist_rest_bridge_center',
            makeRoundedBox(L.wristW * 0.22, L.wristH * 0.72, L.wristD * 0.78, 0.008 * S, 2, 2.3),
            matGel
        );
        bridge.position.set(0, L.padH + L.wristH * 0.36 + 0.002 * S, wristZ);

        const wristPipingPts = buildPerimeterLoop(L.wristW * 0.48, L.wristD * 0.46, 0.018 * S, L.padH + 0.008 * S, 3)
            .map(([px, py, pz]) => [px, py, pz + wristZ]);
        const wristPiping = makeMesh(
            'wrist_rest_seam_piping',
            makeTaperedTube(wristPipingPts, 0.0036 * S, 24, 6, { closed: true, profile: 'round' }),
            matStitch
        );

        const wristBadge = makeMesh(
            'wrist_rest_badge_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
            matMetal
        );
        wristBadge.position.set(0, L.padH + 0.010 * S, wristZ + L.wristD * 0.45);
        animGroup.add(wristTray, cushionL, cushionR, bridge, wristPiping, wristBadge);
    }

    if (hasRgbHub) {
        const lightPts = buildPerimeterLoop(L.padW * 0.5 + L.rLight * 0.25, L.padD * 0.5 + L.rLight * 0.25, L.rCorner, L.baseH + L.clothH * 0.45, 4);
        const lightguide = markNamedPart(makeMesh(
            'rgb_edge_lightguide',
            makeTaperedTube(lightPts, L.rLight, 40, 8, { closed: true, profile: 'round' }),
            matGlow,
            false
        ));
        animGroup.add(lightguide);

        const clipGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5);
        const clipCoords = [
            [-L.padW * 0.16, -L.padD * 0.5 - 0.001 * S],
            [L.padW * 0.16, -L.padD * 0.5 - 0.001 * S],
            [-L.padW * 0.5 - 0.001 * S, 0],
            [L.padW * 0.5 + 0.001 * S, 0]
        ];
        for (const [idx, [cx, cz]] of clipCoords.entries()) {
            const clip = makeMesh(`rgb_clip_${idx}`, clipGeo, matRubber);
            clip.position.set(cx, L.baseH + L.clothH * 0.45, cz);
            if (idx >= 2) clip.rotation.y = Math.PI * 0.5;
            animGroup.add(clip);
        }
        clipGeo.dispose();

        const hubX = -L.padW * 0.30;
        const hubZ = -L.padD * 0.5 - L.hubD * 0.24;
        const hubHousing = markNamedPart(makeMesh(
            'rgb_hub_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.007 * S, 2, L.smooth)),
            matMetal
        ));
        hubHousing.position.set(hubX, L.hubH * 0.5, hubZ);

        const hubPortRecess = makeMesh(
            'rgb_hub_port_recess',
            makeRecessedPanel(0.024 * S, 0.011 * S, 0.010 * S, 0.003 * S, 0.007 * S, 0.0015 * S, { upAxis: '-z' }),
            matRubber
        );
        hubPortRecess.position.set(hubX, L.hubH * 0.46, hubZ - L.hubD * 0.5 + 0.002 * S);

        const hubTopBezel = makeMesh(
            'rgb_hub_top_bezel',
            makeRoundedBox(L.hubW * 0.78, 0.004 * S, L.hubD * 0.62, 0.002 * S, 1, 2.5),
            matRubber
        );
        hubTopBezel.position.set(hubX, L.hubH + 0.001 * S, hubZ);

        const hubButton = makeMesh(
            'rgb_hub_mode_button',
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.5)),
            matMetal
        );
        hubButton.position.set(hubX - 0.012 * S, L.hubH + 0.0035 * S, hubZ);

        const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
        const hubLed = makeMesh('rgb_hub_status_led', ledGeo, matGlow, false);
        hubLed.position.set(hubX + 0.016 * S, L.hubH + 0.003 * S, hubZ);
        ledGeo.dispose();

        const strainRelief = makeMesh(
            'rgb_cable_strain_relief',
            makeRoundedBox(0.016 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5),
            matRubber
        );
        strainRelief.position.set(hubX, L.rCable + 0.004 * S, hubZ - L.hubD * 0.5 - 0.010 * S);

        const cableStartZ = hubZ - L.hubD * 0.5 - 0.018 * S;
        const cablePts = [
            [hubX, L.rCable + 0.003 * S, cableStartZ],
            [hubX - 0.012 * S, L.rCable + 0.001 * S, cableStartZ - 0.042 * S],
            [hubX + 0.048 * S, L.rCable, cableStartZ - 0.072 * S],
            [hubX + 0.135 * S, L.rCable, cableStartZ - 0.068 * S]
        ];
        const braidedCable = markNamedPart(makeMesh(
            'rgb_braided_cable',
            makeTaperedTube(cablePts, L.rCable, 18, 8, { profile: 'round', capEnds: true }),
            matStitch
        ));

        const plugBody = makeMesh(
            'rgb_cable_plug_body',
            makeRoundedBox(0.028 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matRubber
        );
        plugBody.position.set(hubX + 0.148 * S, 0.006 * S, cableStartZ - 0.068 * S);

        const plugTip = makeMesh(
            'rgb_cable_plug_tip',
            bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.5)),
            matMetal
        );
        plugTip.position.set(hubX + 0.167 * S, 0.006 * S, cableStartZ - 0.068 * S);

        animGroup.add(hubHousing, hubPortRecess, hubTopBezel, hubButton, hubLed, strainRelief, braidedCable, plugBody, plugTip);
    }

    addSocket('top_stack', animGroup, [0, L.padH, hasWristRest ? -L.wristD * 0.35 : 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_mouse_pad_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}