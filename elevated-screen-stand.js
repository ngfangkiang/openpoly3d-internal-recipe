// Asset: elevated_screen_stand | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'elevated_screen_stand',
    name: 'Elevated Screen Stand',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_display', 'openable_drawer', 'tiltable_screen', 'surface_placement'],
    sceneTags: ['screen_stand', 'monitor_stand', 'office', 'workstation', 'furniture', 'display', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_aluminum', options: ['studio_aluminum', 'walnut_brass', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 1.52, min: 1.30, max: 1.75, step: 0.05 },
        hasSoundbar: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Aluminum Stand', values: { colorway: 'studio_aluminum', accentColor: '', standHeight: 1.52, hasSoundbar: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Walnut Riser', values: { colorway: 'walnut_brass', accentColor: '', standHeight: 1.30, hasSoundbar: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Executive Display', values: { colorway: 'obsidian_pro', accentColor: '', standHeight: 1.75, hasSoundbar: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Studio Mode', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', standHeight: 1.55, hasSoundbar: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Walnut Stand', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', standHeight: 1.45, hasSoundbar: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'ergonomic_mesh_chair', 'modular_studio_rack', 'conference_huddle_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_aluminum', 'walnut_brass', 'obsidian_pro'], 'studio_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 1.30, 1.75, 1.52);
    const hasSoundbar = options.hasSoundbar !== undefined ? Boolean(options.hasSoundbar) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, hasSoundbar, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_aluminum: {
            frame: '#B8C4D0', housing: '#3A414A', wood: '#D4B48C', trim: '#D8E0E8',
            pad: '#2D323A', cloth: '#4C5460', glow: '#00E5FF'
        },
        walnut_brass: {
            frame: '#3B4048', housing: '#2B3038', wood: '#875732', trim: '#D4A24C',
            pad: '#32423D', cloth: '#54463C', glow: '#FF9E2C'
        },
        obsidian_pro: {
            frame: '#2C313A', housing: '#1F232A', wood: '#464D59', trim: '#A8B6C6',
            pad: '#23272F', cloth: '#383E4A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_aluminum;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

    const L = strictLayout({
        S,
        totalH: standHeight * S,
        footH: 0.028 * S,
        rFoot: 0.032 * S,
        baseW: 0.84 * S,
        baseD: 0.56 * S,
        baseDeckH: 0.044 * S,
        baseCollarH: 0.046 * S,
        footX: 0.34 * S,
        footZ: 0.21 * S,
        colSpanX: 0.19 * S,
        colW: 0.068 * S,
        colD: 0.078 * S,
        colBaseY: 0.064 * S,
        colTopY: (standHeight - 0.14) * S,
        shelfY: 0.75 * S,
        shelfW: 0.68 * S,
        shelfD: 0.34 * S,
        shelfThick: 0.036 * S,
        shelfZ: 0.065 * S,
        drawerW: 0.40 * S,
        drawerH: 0.088 * S,
        drawerD: 0.26 * S,
        drawerStroke: 0.19 * S,
        vesaY: (standHeight - 0.24) * S,
        vesaZ: 0.068 * S,
        screenW: 0.94 * S,
        screenH: 0.54 * S,
        screenD: 0.052 * S,
        screenInnerW: 0.86 * S,
        screenInnerH: 0.45 * S,
        soundbarW: 0.62 * S,
        soundbarH: 0.068 * S,
        soundbarD: 0.066 * S,
        rBolt: 0.011 * S,
        rLens: 0.016 * S,
        rCable: 0.011 * S
    });

    const matFrame = makeMat('mat_stand_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHousing = makeMat('mat_stand_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.08,
        weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matPad = makeMat('mat_stand_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_stand_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.22, depthWrite: false
    });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_screen_ui', (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#121926');
        bg.addColorStop(1, '#1E2A3D');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#25354D';
        ctx.fillRect(16, 14, w - 32, 28);
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(32, 28, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8F1FA';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('STUDIO DISPLAY  //  LIVE TELEMETRY', 48, 33, w - 120);

        ctx.fillStyle = '#1B2738';
        ctx.fillRect(16, 54, 290, 184);
        ctx.strokeStyle = '#334866';
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 54, 290, 184);

        const bars = [0.42, 0.68, 0.55, 0.84, 0.72, 0.91, 0.64, 0.78];
        for (let i = 0; i < bars.length; i++) {
            const bh = Math.round(bars[i] * 118);
            const bx = 34 + i * 32;
            const by = 214 - bh;
            ctx.fillStyle = i % 2 === 0 ? '#00E5FF' : '#2F6FD6';
            ctx.fillRect(bx, by, 20, bh);
        }
        ctx.fillStyle = '#A8BDD4';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('SIGNAL BANDWIDTH', 32, 76, 240);

        ctx.fillStyle = '#1B2738';
        ctx.fillRect(320, 54, 176, 86);
        ctx.strokeRect(320, 54, 176, 86);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('60.0 Hz', 336, 100, 144);
        ctx.fillStyle = '#9BB0C8';
        ctx.font = '12px sans-serif';
        ctx.fillText('COLOR CALIBRATED', 336, 124, 144);

        ctx.fillStyle = '#1B2738';
        ctx.fillRect(320, 152, 176, 86);
        ctx.strokeRect(320, 152, 176, 86);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(336, 186, 144, 14);
        ctx.fillStyle = '#E8F1FA';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('LINK STATUS: ACTIVE', 336, 176, 144);
        ctx.fillStyle = '#9BB0C8';
        ctx.font = '11px sans-serif';
        ctx.fillText('USB-C PD 100W READY', 336, 222, 144);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.90 : 0.34,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.34,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.90
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_aluminum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
        if (matByName.mat_stand_housing) matByName.mat_stand_housing.color.set(p.housing);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
        if (matByName.mat_stand_pad) matByName.mat_stand_pad.color.set(p.pad);
        if (matByName.mat_stand_cloth) matByName.mat_stand_cloth.color.set(p.cloth);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.24);
            setNightEmissive(matByName.mat_stand_glow, g, 1.45);
        }
    });

    const baseGroup = markNamedPart(makeMesh(
        'stand_base_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseDeckH, L.baseD, 0.018 * S, 2, smooth)),
        matHousing
    ));
    baseGroup.position.set(0, L.footH + L.baseDeckH * 0.5 - 0.008 * S, 0);
    animGroup.add(baseGroup);

    const baseCollar = makeMesh(
        'stand_base_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.70, L.baseCollarH, L.baseD * 0.56, 0.014 * S, 2, smooth)),
        matFrame
    );
    baseCollar.position.set(0, L.footH + L.baseDeckH + L.baseCollarH * 0.5 - 0.016 * S, -0.02 * S);
    animGroup.add(baseCollar);

    const baseFrontAccent = makeMesh(
        'stand_base_front_strip',
        makeRoundedBox(L.baseW * 0.56, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matTrim
    );
    baseFrontAccent.position.set(0, L.footH + L.baseDeckH * 0.5 - 0.008 * S, L.baseD * 0.5 + 0.002 * S);
    animGroup.add(baseFrontAccent);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.05, L.footH * 0.45],
        [L.rFoot * 0.86, L.footH], [0, L.footH]
    ], 12);
    const footRingGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.94, 0], [L.rFoot * 0.94, L.footH * 0.35], [0, L.footH * 0.35]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`stand_foot_${tag}`, footGeo, matPad);
            foot.position.set(sx * L.footX, 0, sz * L.footZ);
            const ring = makeMesh(`stand_foot_collar_${tag}`, footRingGeo, matTrim);
            ring.position.set(sx * L.footX, L.footH * 0.62, sz * L.footZ);
            animGroup.add(foot, ring);
        }
    }
    footGeo.dispose();
    footRingGeo.dispose();

    const colH = L.colTopY - L.colBaseY;
    const colMidY = L.colBaseY + colH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.colSpanX;
        const col = markNamedPart(makeMesh(
            `stand_column_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.012 * S, 2, smooth)),
            matFrame
        ));
        col.position.set(cx, colMidY, -0.02 * S);

        const inlay = makeMesh(
            `stand_column_inlay_${tag}`,
            makeRoundedBox(0.014 * S, colH - 0.10 * S, 0.026 * S, 0.004 * S, 1, 2.5),
            matHousing
        );
        inlay.position.set(cx + sgn * (L.colW * 0.5 + 0.002 * S), colMidY, -0.02 * S);

        const cap = makeMesh(
            `stand_column_cap_${tag}`,
            makeRoundedBox(L.colW + 0.014 * S, 0.026 * S, L.colD + 0.014 * S, 0.008 * S, 2, smooth),
            matTrim
        );
        cap.position.set(cx, L.colTopY + 0.006 * S, -0.02 * S);

        const gusset = makeMesh(
            `stand_column_gusset_${tag}`,
            makeRoundedBox(L.colW + 0.028 * S, 0.062 * S, L.colD + 0.048 * S, 0.010 * S, 2, smooth),
            matHousing
        );
        gusset.position.set(cx, L.colBaseY + 0.036 * S, -0.02 * S);

        animGroup.add(col, inlay, cap, gusset);
    }

    makeStrutBetween(
        'stand_brace_low',
        [-L.colSpanX, 0.30 * S, -0.02 * S],
        [L.colSpanX, 0.30 * S, -0.02 * S],
        0.018 * S, matHousing, { parent: animGroup, embed: 0.018 * S }
    );
    makeStrutBetween(
        'stand_brace_mid',
        [-L.colSpanX, L.shelfY - 0.14 * S, -0.02 * S],
        [L.colSpanX, L.shelfY - 0.14 * S, -0.02 * S],
        0.018 * S, matHousing, { parent: animGroup, embed: 0.018 * S }
    );
    makeStrutBetween(
        'stand_brace_high',
        [-L.colSpanX, L.vesaY - 0.14 * S, -0.02 * S],
        [L.colSpanX, L.vesaY - 0.14 * S, -0.02 * S],
        0.018 * S, matTrim, { parent: animGroup, embed: 0.018 * S }
    );

    const shelfTop = markNamedPart(makeMesh(
        'stand_media_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.012 * S, 2, smooth)),
        matWood
    ));
    shelfTop.position.set(0, L.shelfY - L.shelfThick * 0.5, L.shelfZ);
    animGroup.add(shelfTop);

    const shelfPad = makeMesh(
        'stand_shelf_pad',
        makeRoundedBox(L.shelfW * 0.56, 0.008 * S, L.shelfD * 0.62, 0.004 * S, 1, 2.5),
        matPad
    );
    shelfPad.position.set(-0.04 * S, L.shelfY + 0.002 * S, L.shelfZ + 0.015 * S);
    animGroup.add(shelfPad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `stand_shelf_bracket_${tag}`,
            [sgn * L.colSpanX, L.shelfY - 0.16 * S, -0.01 * S],
            [sgn * (L.colSpanX + 0.04 * S), L.shelfY - L.shelfThick + 0.005 * S, L.shelfZ + 0.09 * S],
            0.014 * S, matTrim, { parent: animGroup, embed: 0.016 * S }
        );
    }

    const drawerHousingH = L.drawerH + 0.028 * S;
    const drawerCenterY = L.shelfY - L.shelfThick - drawerHousingH * 0.5 + 0.006 * S;
    const drawerHousing = markNamedPart(makeMesh(
        'stand_drawer_housing',
        makeRecessedPanel(L.drawerW + 0.038 * S, drawerHousingH, L.drawerD + 0.016 * S, 0.016 * S, L.drawerD - 0.012 * S, 0.005 * S, { upAxis: '+z' }),
        matHousing
    ));
    drawerHousing.position.set(0, drawerCenterY, L.shelfZ - 0.012 * S);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_tray_pivot',
        animGroup,
        [0, drawerCenterY, L.shelfZ + L.drawerD * 0.5 - 0.006 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'stand_drawer_box',
        makeRecessedPanel(L.drawerW - 0.008 * S, L.drawerH - 0.004 * S, L.drawerD - 0.024 * S, 0.013 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -(L.drawerD - 0.024 * S) * 0.5);

    const drawerFace = makeMesh(
        'stand_drawer_face',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, smooth)),
        matWood
    );
    drawerFace.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'stand_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
        matTrim
    );
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    const spineH = L.vesaY - L.colBaseY - 0.14 * S;
    const cableSpine = markNamedPart(makeMesh(
        'stand_rear_cable_spine',
        makeRecessedPanel(0.11 * S, spineH, 0.044 * S, 0.014 * S, 0.026 * S, 0.005 * S, { upAxis: '-z' }),
        matHousing
    ));
    cableSpine.position.set(0, L.colBaseY + spineH * 0.5 + 0.04 * S, -0.068 * S);
    animGroup.add(cableSpine);

    const cableCurve = [
        [0, L.vesaY - 0.06 * S, -0.072 * S],
        [0, L.shelfY + 0.10 * S, -0.076 * S],
        [0, L.shelfY - 0.16 * S, -0.078 * S],
        [0, 0.28 * S, -0.074 * S],
        [0, L.colBaseY + 0.01 * S, -0.042 * S]
    ];
    const powerCable = makeMesh(
        'stand_rear_power_cable',
        makeTaperedTube(cableCurve, L.rCable, 16, 8),
        matPad
    );
    animGroup.add(powerCable);

    for (let i = 0; i < 3; i++) {
        const cy = L.colBaseY + 0.22 * S + i * (spineH * 0.34);
        const clip = makeMesh(
            `stand_cable_clip_${i + 1}`,
            makeRoundedBox(0.082 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.5),
            matTrim
        );
        clip.position.set(0, cy, -0.088 * S);
        animGroup.add(clip);
    }

    const rearHub = markNamedPart(makeMesh(
        'stand_rear_power_hub',
        makeRecessedPanel(0.24 * S, 0.092 * S, 0.056 * S, 0.014 * S, 0.022 * S, 0.005 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearHub.position.set(0, L.shelfY - 0.08 * S, -0.084 * S);
    const rearHubLed = makeMesh(
        'stand_rear_hub_led',
        makeRoundedBox(0.036 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    rearHubLed.position.set(0.075 * S, L.shelfY - 0.055 * S, -0.112 * S);
    animGroup.add(rearHub, rearHubLed);

    const vesaCarriage = markNamedPart(makeMesh(
        'stand_vesa_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX * 2 + 0.14 * S, 0.16 * S, 0.095 * S, 0.014 * S, 2, smooth)),
        matHousing
    ));
    vesaCarriage.position.set(0, L.vesaY, -0.016 * S);
    animGroup.add(vesaCarriage);

    const tiltNeck = makeMesh(
        'stand_vesa_neck',
        makeRoundedBox(0.14 * S, 0.11 * S, 0.074 * S, 0.010 * S, 2, smooth),
        matTrim
    );
    tiltNeck.position.set(0, L.vesaY, 0.032 * S);
    animGroup.add(tiltNeck);

    const screenTiltPivot = markNamedPart(mountPivotAtLocal(
        'screen_tilt_pivot',
        animGroup,
        [0, L.vesaY, L.vesaZ],
        {
            role: 'screen_tilt',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-20, 15] },
            defaultOpenRatio: openAmount
        }
    ));
    const screenTiltOff = makeOffsetGroup(screenTiltPivot, 'screen_tilt_offset', { rot: [openAmount * -0.16, 0, 0] });

    const vesaPlate = makeMesh(
        'screen_vesa_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.022 * S, 0.008 * S, 2, smooth)),
        matFrame
    );
    vesaPlate.position.set(0, 0, 0.008 * S);

    const screenBody = markNamedPart(makeMesh(
        'screen_chassis_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.screenH, L.screenD, 0.020 * S, 2, smooth)),
        matHousing
    ));
    screenBody.position.set(0, 0.015 * S, L.screenD * 0.5 + 0.012 * S);

    const screenBezel = markNamedPart(makeMesh(
        'screen_front_bezel',
        makeRecessedPanel(L.screenW - 0.022 * S, L.screenH - 0.022 * S, 0.024 * S, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matFrame
    ));
    screenBezel.position.set(0, 0.015 * S, L.screenD + 0.014 * S);

    const screenBacking = makeMesh(
        'screen_display_panel',
        makeRoundedBox(L.screenInnerW + 0.008 * S, L.screenInnerH + 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4),
        matPad
    );
    screenBacking.position.set(0, 0.015 * S, L.screenD + 0.010 * S);

    const screenGlass = makeMesh(
        'screen_front_glass',
        makeRoundedBox(L.screenInnerW + 0.004 * S, L.screenInnerH + 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.4),
        matGlass,
        false
    );
    screenGlass.position.set(0, 0.015 * S, L.screenD + 0.022 * S);

    const rearVentPanel = makeMesh(
        'screen_rear_vent_bay',
        makeRecessedPanel(L.screenW * 0.56, 0.11 * S, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matPad
    );
    rearVentPanel.position.set(0, 0.14 * S, 0.008 * S);

    const biasLightBar = makeMesh(
        'screen_rear_bias_light',
        makeRoundedBox(L.screenW * 0.54, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.5),
        matGlow,
        false
    );
    biasLightBar.position.set(0, -0.155 * S, 0.007 * S);

    const frontStatusLed = makeMesh(
        'screen_front_status_led',
        makeRoundedBox(0.036 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4),
        matGlow,
        false
    );
    frontStatusLed.position.set(0, 0.015 * S - L.screenH * 0.5 + 0.020 * S, L.screenD + 0.028 * S);

    screenTiltOff.add(
        vesaPlate, screenBody, screenBezel, screenBacking,
        screenGlass, rearVentPanel, biasLightBar, frontStatusLed
    );

    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.014 * S], [L.rBolt * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`screen_vesa_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
            bolt.rotation.x = -Math.PI * 0.5;
            bolt.position.set(sx * 0.082 * S, sy * 0.072 * S, -0.001 * S);
            screenTiltOff.add(bolt);
        }
    }
    boltGeo.dispose();

    mountSurfaceDecal(
        'screen_ui_decal',
        screenBacking,
        matScreenDecal,
        [L.screenInnerW, L.screenInnerH],
        { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: screenTiltOff }
    );

    if (hasSoundbar) {
        const sbY = 0.015 * S - L.screenH * 0.5 - L.soundbarH * 0.5 - 0.024 * S;
        const sbZ = L.screenD * 0.5 + 0.026 * S;
        const soundbarBody = markNamedPart(makeMesh(
            'screen_soundbar_body',
            bakeConvexEdgeHighlight(makeRoundedBox(L.soundbarW, L.soundbarH, L.soundbarD, 0.014 * S, 2, smooth)),
            matHousing
        ));
        soundbarBody.position.set(0, sbY, sbZ);

        const soundbarGrille = makeMesh(
            'screen_soundbar_grille',
            makeRecessedPanel(L.soundbarW - 0.044 * S, L.soundbarH - 0.018 * S, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }),
            matCloth
        );
        soundbarGrille.position.set(0, sbY, sbZ + L.soundbarD * 0.5 + 0.001 * S);
        screenTiltOff.add(soundbarBody, soundbarGrille);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `screen_soundbar_mount_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.18 * S, sbY + L.soundbarH * 0.35, sbZ - 0.006 * S],
                [sgn * 0.18 * S, 0.015 * S - L.screenH * 0.5 + 0.012 * S, L.screenD * 0.5 + 0.012 * S],
                0.010 * S, matTrim, { parent: screenTiltOff, embed: 0.012 * S }
            );
        }

        const camY = 0.015 * S + L.screenH * 0.5 + 0.022 * S;
        const camZ = L.screenD * 0.5 + 0.020 * S;
        const camPod = markNamedPart(makeMesh(
            'screen_webcam_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.044 * S, 0.056 * S, 0.012 * S, 2, smooth)),
            matFrame
        ));
        camPod.position.set(0, camY, camZ);

        const lensGeo = makeLatheProfile([
            [0, 0], [L.rLens, 0], [L.rLens, 0.016 * S], [L.rLens * 0.78, 0.020 * S], [0, 0.020 * S]
        ], 12);
        const camLens = makeMesh('screen_webcam_lens', lensGeo, matHousing);
        camLens.rotation.x = Math.PI * 0.5;
        camLens.position.set(0, camY, camZ + 0.024 * S);
        lensGeo.dispose();

        const camGlass = makeMesh('screen_webcam_glass', new THREE.SphereGeometry(L.rLens * 0.70, 10, 8), matGlass, false);
        camGlass.position.set(0, camY, camZ + 0.038 * S);

        const camLed = makeMesh('screen_webcam_led', makeRoundedBox(0.014 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
        camLed.position.set(0.038 * S, camY, camZ + 0.028 * S);

        screenTiltOff.add(camPod, camLens, camGlass, camLed);
    }

    addSocket('tabletop_center', animGroup, [0, L.shelfY, L.shelfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -(L.drawerD - 0.024 * S) * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', screenTiltOff, [0, 0.015 * S, L.screenD + 0.026 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', screenTiltOff, [0, 0.015 * S + L.screenH * 0.5 + (hasSoundbar ? 0.044 * S : 0.004 * S), L.screenD * 0.5 + 0.014 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([baseGroup, baseCollar, shelfTop], { name: 'col_stand_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(screenTiltOff, { name: 'col_screen_head', type: 'box', parentNode: screenTiltOff, layer: 'prop' });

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