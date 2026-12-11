// Asset: modular_podcast_broadcast_desk | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'modular_podcast_broadcast_desk',
    name: 'Modular Podcast & Streaming Broadcast Desk',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'broadcast_studio', 'surface_placement'],
    sceneTags: ['desk', 'podcast', 'streaming', 'broadcast', 'creator_studio', 'workstation', 'modular', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_broadcast', options: ['obsidian_broadcast', 'walnut_podcast', 'arctic_creator'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.35, max: 1.85, step: 0.10 },
        hasBroadcastRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Broadcast Suite', values: { colorway: 'obsidian_broadcast', accentColor: '', widthSpan: 1.60, hasBroadcastRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Creator Desk', values: { colorway: 'arctic_creator', accentColor: '', widthSpan: 1.35, hasBroadcastRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Podcast Studio', values: { colorway: 'walnut_podcast', accentColor: '', widthSpan: 1.85, hasBroadcastRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Live On-Air Stream', values: { colorway: 'obsidian_broadcast', accentColor: '#FF3B6B', widthSpan: 1.65, hasBroadcastRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Walnut Audio Desk', values: { colorway: 'walnut_podcast', accentColor: '#00E5FF', widthSpan: 1.50, hasBroadcastRig: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_boom_microphone_stand', 'ergonomic_creator_mesh_chair', 'acoustic_foam_wall_panel_set', 'streaming_ring_light_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_broadcast', 'walnut_podcast', 'arctic_creator'], 'obsidian_broadcast');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 1.85, 1.60);
    const hasBroadcastRig = options.hasBroadcastRig !== undefined ? Boolean(options.hasBroadcastRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBroadcastRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_broadcast: {
            wood: '#333944', frame: '#22262E', trim: '#C2CDD8', pad: '#262C36',
            chassis: '#2C313C', acoustic: '#1E222A', rubber: '#181B22', glow: '#00E5FF', tally: '#FF3B6B'
        },
        walnut_podcast: {
            wood: '#7A4F2B', frame: '#2A2F38', trim: '#D4A24C', pad: '#2E3D38',
            chassis: '#30343D', acoustic: '#23262E', rubber: '#1C1E24', glow: '#FF9E2C', tally: '#FF3B6B'
        },
        arctic_creator: {
            wood: '#E4E8EE', frame: '#4C5564', trim: '#B8C4D0', pad: '#3A4A64',
            chassis: '#D2D8E2', acoustic: '#404856', rubber: '#262B34', glow: '#00E5FF', tally: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_broadcast;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.5);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.75 * S,
        deskD: 0.78 * S,
        topThick: 0.048 * S,
        apronH: 0.115 * S,
        legX: (widthSpan * 0.5 - 0.12) * S,
        skidL: 0.68 * S,
        skidW: 0.068 * S,
        skidH: 0.036 * S,
        colW: 0.064 * S,
        colD: 0.088 * S,
        riserW: (widthSpan - 0.12) * S,
        riserD: 0.25 * S,
        riserH: 0.125 * S,
        riserTopThick: 0.028 * S,
        riserZ: (-0.78 * 0.5 + 0.145) * S,
        riserTopY: (0.75 + 0.125) * S,
        drawerW: Math.min(0.68, widthSpan * 0.44) * S,
        drawerH: 0.072 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.24 * S,
        boomClampX: -(widthSpan * 0.5 - 0.15) * S,
        boomClampZ: (-0.78 * 0.5 + 0.07) * S
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', { color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matTrim = makeMat('mat_desk_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', { color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matChassis = makeMat('mat_gear_chassis', 'primary_surface', { color: pal.chassis, roughness: 0.44, metalness: 0.08 });
    const matAcoustic = makeMat('mat_acoustic_cloth', 'cloth_accent', { color: pal.acoustic, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_studio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTally = makeMat('mat_tally_led', 'emissive_core', {
        color: pal.tally, roughness: 0.14, metalness: 0.05,
        emissive: pal.tally, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.tally, dayEmissiveIntensity: 0.35, nightEmissive: pal.tally, nightEmissiveIntensity: 1.65
    });

    const matScreenMain = makeCanvasDecal('mat_screen_obs', (ctx, w, h) => {
        ctx.fillStyle = '#0F1520';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#182234';
        ctx.fillRect(14, 14, w - 28, 30);
        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath(); ctx.arc(32, 29, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#E8F0FA';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('LIVE STUDIO · 1080p60 · 48kHz', 48, 35, w - 70);
        ctx.fillStyle = '#141D2C';
        ctx.fillRect(14, 54, Math.floor(w * 0.64), h - 118);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 42; i++) {
            const px = 22 + (i / 42) * (Math.floor(w * 0.64) - 16);
            const py = 54 + (h - 118) * 0.5 + Math.sin(i * 0.65) * 26 * Math.cos(i * 0.22);
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        const rx = 24 + Math.floor(w * 0.64);
        const rw = w - rx - 14;
        ctx.fillStyle = '#182234';
        ctx.fillRect(rx, 54, rw, h - 118);
        for (let b = 0; b < 8; b++) {
            const bh = 28 + ((b * 23 + 17) % 66);
            ctx.fillStyle = b > 5 ? '#FF9E2C' : '#35E08A';
            ctx.fillRect(rx + 12 + b * 17, h - 78 - bh, 11, bh);
        }
        ctx.fillStyle = '#1B273A';
        ctx.fillRect(14, h - 54, w - 28, 40);
        ctx.fillStyle = '#9DB4D0';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('CH1 MIC   CH2 GUEST   CH3 SFX   MASTER -6dB', 26, h - 29, w - 52);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.72 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.72
    });

    const matScreenChat = makeCanvasDecal('mat_screen_chat', (ctx, w, h) => {
        ctx.fillStyle = '#101521';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D273B';
        ctx.fillRect(10, 10, w - 20, 34);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('STREAM CHAT', 22, 33, w - 44);
        const colors = ['#00E5FF', '#FF9E2C', '#56E080', '#FF5C8A', '#A88BFF'];
        for (let i = 0; i < 11; i++) {
            const y = 62 + i * 38;
            ctx.fillStyle = colors[i % colors.length];
            ctx.fillRect(16, y, 54, 10);
            ctx.fillStyle = '#B8C8DC';
            ctx.fillRect(78, y, w - 98 - ((i * 29) % 50), 10);
            ctx.fillStyle = '#6C7D96';
            ctx.fillRect(16, y + 15, w - 60 - ((i * 41) % 70), 8);
        }
    }, {
        width: 256, height: 512, transparent: false, roughness: 0.18,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.20,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
    });

    const matMixerUi = makeCanvasDecal('mat_mixer_ui', (ctx, w, h) => {
        ctx.fillStyle = '#131822';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1F2736';
        ctx.fillRect(10, 10, w - 20, h - 20);
        for (let ch = 0; ch < 4; ch++) {
            const bx = 26 + ch * 116;
            ctx.fillStyle = '#0D1118';
            ctx.fillRect(bx, 24, 92, h - 48);
            for (let seg = 0; seg < 10; seg++) {
                ctx.fillStyle = seg > 7 ? '#FF3B6B' : (seg > 5 ? '#FF9E2C' : '#32E08A');
                ctx.fillRect(bx + 10, h - 42 - seg * 16, 72, 10);
            }
        }
        ctx.fillStyle = '#DCE8F8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('MIXER DSP · 4-CH PRO', 24, 20, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.62 : 0.18,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.62
    });

    const matOnAir = makeCanvasDecal('mat_on_air_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B0D16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FF3B6B';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FF527D';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ON AIR', w * 0.5, h * 0.52, w - 36);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.16,
        emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.20 : 0.32,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.32, nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_broadcast;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_gear_chassis) matByName.mat_gear_chassis.color.set(p.chassis);
        if (matByName.mat_acoustic_cloth) matByName.mat_acoustic_cloth.color.set(p.acoustic);
        if (matByName.mat_studio_glow) {
            matByName.mat_studio_glow.color.set(g);
            setDayEmissive(matByName.mat_studio_glow, g, 0.28);
            setNightEmissive(matByName.mat_studio_glow, g, 1.55);
        }
    });

    // 1. Primary Tabletop & Acoustic Desk Mat
    const tabletop = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, smooth)), matWood));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const deskPad = makeMesh('desk_acoustic_mat', makeRoundedBox(L.deskW * 0.58, 0.008 * S, L.deskD * 0.46, 0.004 * S, 1, 2.6), matPad);
    deskPad.position.set(0, L.deskH + 0.004 * S, 0.14 * S);
    animGroup.add(deskPad);

    const grommetGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.008 * S], [0.024 * S, 0.008 * S], [0.024 * S, 0.002 * S], [0, 0.002 * S]], 12);
    for (const sgn of [-1, 1]) {
        const grom = makeMesh(`desk_grommet_${sgn > 0 ? 'l' : 'r'}`, grommetGeo, matRubber);
        grom.position.set(sgn * (L.deskW * 0.34), L.deskH - 0.002 * S, -0.06 * S);
        animGroup.add(grom);
    }
    grommetGeo.dispose();

    // Under-desk rear RGB accent light bar (localized emissive strip)
    const rgbBar = makeMesh('desk_rear_rgb_strip', makeRoundedBox(L.deskW * 0.72, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.5), matGlow, false);
    rgbBar.position.set(0, L.deskH - L.topThick - 0.008 * S, -L.deskD * 0.5 + 0.028 * S);
    animGroup.add(rgbBar);

    // 2. Heavy-Duty Dual-Column Studio Legs, Skids, Stretcher & Rear Cable Management
    const colH = L.deskH - L.topThick - L.skidH + 0.02 * S;
    const footGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.016 * S, 0.020 * S], [0, 0.020 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legX;

        const skid = markNamedPart(makeMesh(`desk_skid_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.010 * S, 2, smooth)), matFrame));
        skid.position.set(lx, L.skidH * 0.5 + 0.012 * S, 0);
        animGroup.add(skid);

        for (const sz of [-1, 1]) {
            const foot = makeMesh(`desk_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(lx, 0, sz * (L.skidL * 0.5 - 0.055 * S));
            animGroup.add(foot);
        }

        const colLower = markNamedPart(makeMesh(`desk_leg_col_${tag}`, makeRoundedBox(L.colW, colH * 0.56, L.colD, 0.010 * S, 2, smooth), matFrame));
        colLower.position.set(lx, L.skidH + colH * 0.26, -0.06 * S);
        const colUpper = makeMesh(`desk_leg_stage_${tag}`, makeRoundedBox(L.colW * 0.84, colH * 0.52, L.colD * 0.84, 0.008 * S, 2, smooth), matTrim);
        colUpper.position.set(lx, L.skidH + colH * 0.72, -0.06 * S);
        const cradle = makeMesh(`desk_top_cradle_${tag}`, makeRoundedBox(L.colW * 1.15, 0.036 * S, L.deskD * 0.78, 0.008 * S, 1, 2.5), matFrame);
        cradle.position.set(lx, L.deskH - L.topThick - 0.014 * S, 0);
        animGroup.add(colLower, colUpper, cradle);
    }
    footGeo.dispose();

    // Continuous rear crossbar + recessed modesty panel + upward cable tray (BACK 3/4 polish)
    const rearCrossbar = markNamedPart(makeMesh('desk_rear_crossbar', makeRoundedBox(L.legX * 2 + 0.02 * S, 0.048 * S, 0.044 * S, 0.008 * S, 1, 2.5), matFrame));
    rearCrossbar.position.set(0, 0.24 * S, -0.06 * S);
    const modestyPanel = markNamedPart(makeMesh('desk_rear_modesty_panel', makeRecessedPanel(L.legX * 2 - 0.04 * S, 0.22 * S, 0.036 * S, 0.024 * S, 0.018 * S, 0.006 * S), matFrame));
    modestyPanel.rotation.y = Math.PI;
    modestyPanel.position.set(0, L.deskH - L.topThick - 0.13 * S, -L.deskD * 0.5 + 0.07 * S);
    const cableTray = makeMesh('desk_rear_cable_tray', makeRecessedPanel(L.deskW * 0.60, 0.088 * S, 0.11 * S, 0.012 * S, 0.072 * S, 0.005 * S, { upAxis: '+y' }), matChassis);
    cableTray.position.set(0, L.deskH - L.topThick - 0.095 * S, -L.deskD * 0.5 + 0.135 * S);
    const powerBrick = makeMesh('desk_power_strip', makeRoundedBox(0.32 * S, 0.034 * S, 0.056 * S, 0.006 * S, 1, 2.5), matRubber);
    powerBrick.position.set(-0.08 * S, L.deskH - L.topThick - 0.11 * S, -L.deskD * 0.5 + 0.135 * S);
    animGroup.add(rearCrossbar, modestyPanel, cableTray, powerBrick);

    // Side headphone hook mounted cleanly to right cradle (-X)
    const hookArm = makeMesh('desk_headphone_hook', makeRoundedBox(0.065 * S, 0.018 * S, 0.028 * S, 0.006 * S, 1, 2.5), matTrim);
    hookArm.position.set(-L.deskW * 0.5 - 0.018 * S, L.deskH - L.topThick - 0.012 * S, 0.20 * S);
    const hookLip = makeMesh('desk_headphone_lip', makeRoundedBox(0.016 * S, 0.042 * S, 0.028 * S, 0.005 * S, 1, 2.5), matTrim);
    hookLip.position.set(-L.deskW * 0.5 - 0.046 * S, L.deskH - L.topThick + 0.002 * S, 0.20 * S);
    animGroup.add(hookArm, hookLip);

    // 3. Sliding Under-Desk Controller / Keyboard Tray (prismatic_slide)
    const drawerY = L.deskH - L.topThick - L.drawerH * 0.5 - 0.018 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, drawerY, L.deskD * 0.5 - 0.045 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerTray = markNamedPart(makeMesh('desk_keyboard_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerTray.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('desk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matTrim);
    drawerPull.position.set(0, 0, 0.024 * S);
    const keyboardDeck = makeMesh('tray_studio_keyboard', makeRoundedBox(L.drawerW * 0.62, 0.018 * S, 0.14 * S, 0.005 * S, 1, 2.5), matChassis);
    keyboardDeck.position.set(-L.drawerW * 0.10, -L.drawerH * 0.16, -L.drawerD * 0.48);
    const macroPad = makeMesh('tray_stream_deck', makeRoundedBox(0.11 * S, 0.022 * S, 0.095 * S, 0.006 * S, 1, 2.5), matRubber);
    macroPad.position.set(L.drawerW * 0.30, -L.drawerH * 0.14, -L.drawerD * 0.48);
    drawerOff.add(drawerTray, drawerFront, drawerPull, keyboardDeck, macroPad);

    // 4. Modular Studio Riser Bridge & Dual 19" 2U Outboard Rack Bays
    const riserShelf = markNamedPart(makeMesh('studio_riser_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, L.riserTopThick, L.riserD, 0.010 * S, 2, smooth)), matWood));
    riserShelf.position.set(0, L.riserTopY - L.riserTopThick * 0.5, L.riserZ);
    animGroup.add(riserShelf);

    const postH = L.riserH - L.riserTopThick + 0.022 * S;
    const rackBayW = Math.min(0.46, L.riserW * 0.34) * S;
    const rackBayH = L.riserH - L.riserTopThick - 0.006 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.riserW * 0.5 - 0.045 * S);
        const post = makeMesh(`riser_post_${tag}`, makeRoundedBox(0.032 * S, postH, L.riserD * 0.84, 0.006 * S, 1, 2.5), matFrame);
        post.position.set(px, L.deskH + postH * 0.5 - 0.01 * S, L.riserZ);
        animGroup.add(post);

        const rackX = sgn * (L.riserW * 0.25);
        const rackUnit = markNamedPart(makeMesh(`rack_preamp_${tag}`, makeRecessedPanel(rackBayW, rackBayH, L.riserD * 0.82, 0.014 * S, 0.016 * S, 0.005 * S), matChassis));
        rackUnit.position.set(rackX, L.deskH + rackBayH * 0.5, L.riserZ + 0.008 * S);
        animGroup.add(rackUnit);

        const rKnob = 0.012 * S;
        const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob * 0.92, 0.018 * S], [0, 0.018 * S]], 8);
        for (let k = 0; k < 3; k++) {
            const kn = makeMesh(`rack_knob_${tag}_${k}`, knobGeo, matTrim);
            kn.rotation.x = Math.PI * 0.5;
            kn.position.set(rackX + (k - 1) * (rackBayW * 0.24), L.deskH + rackBayH * 0.52, L.riserZ + L.riserD * 0.41);
            animGroup.add(kn);
        }
        knobGeo.dispose();
    }

    // 5. Desktop Podcast Audio Mixer Console (Center-Right on Desk Mat)
    const mixerX = L.deskW * 0.22;
    const mixerZ = 0.14 * S;
    const mixerW = 0.30 * S, mixerH = 0.056 * S, mixerD = 0.22 * S;
    const mixerBody = markNamedPart(makeMesh('podcast_audio_mixer', bakeConvexEdgeHighlight(makeRoundedBox(mixerW, mixerH, mixerD, 0.010 * S, 2, smooth, 0.92)), matChassis));
    mixerBody.position.set(mixerX, L.deskH + mixerH * 0.5 + 0.004 * S, mixerZ);
    mixerBody.rotation.x = 0.10;
    animGroup.add(mixerBody);
    mountSurfaceDecal('mixer_vu_screen', mixerBody, matMixerUi, [mixerW * 0.78, mixerD * 0.34], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.048 * S]
    });
    for (let f = 0; f < 4; f++) {
        const fx = mixerX - mixerW * 0.32 + f * (mixerW * 0.16);
        const fader = makeMesh(`mixer_fader_${f}`, makeRoundedBox(0.018 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.5), matTrim);
        fader.position.set(fx, L.deskH + mixerH + 0.006 * S, mixerZ + 0.042 * S - (f % 2) * 0.018 * S);
        animGroup.add(fader);
    }
    for (let p = 0; p < 4; p++) {
        const padBtn = makeMesh(`mixer_sfx_pad_${p}`, makeRoundedBox(0.026 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.4), p === 0 ? matTally : matGlow, false);
        padBtn.position.set(mixerX + mixerW * 0.24 + (p % 2) * 0.036 * S, L.deskH + mixerH + 0.004 * S, mixerZ + 0.018 * S + Math.floor(p / 2) * 0.036 * S);
        animGroup.add(padBtn);
    }

    // 6. Dual Studio Monitor Speakers on Angled Isolation Pads
    const rWoofer = 0.048 * S;
    const wooferGeo = makeLatheProfile([[0, 0], [rWoofer, 0], [rWoofer * 0.82, 0.012 * S], [rWoofer * 0.28, 0.004 * S], [0, 0.010 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.riserW * 0.43);
        const sz = L.riserZ;
        const yaw = -sgn * 0.28;
        const spkGroup = new THREE.Group();
        spkGroup.name = `studio_speaker_grp_${tag}`;
        spkGroup.position.set(sx, L.riserTopY, sz);
        spkGroup.rotation.y = yaw;

        const isoPad = makeMesh(`speaker_iso_pad_${tag}`, makeRoundedBox(0.155 * S, 0.022 * S, 0.185 * S, 0.006 * S, 1, 2.5), matAcoustic);
        isoPad.position.set(0, 0.010 * S, 0);
        const spkCab = markNamedPart(makeMesh(`studio_speaker_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.23 * S, 0.175 * S, 0.014 * S, 2, smooth)), matChassis));
        spkCab.position.set(0, 0.132 * S, 0);
        const woofer = makeMesh(`speaker_woofer_${tag}`, wooferGeo, matTrim);
        woofer.rotation.x = Math.PI * 0.5;
        woofer.position.set(0, 0.095 * S, 0.086 * S);
        const tweeter = makeMesh(`speaker_tweeter_${tag}`, new THREE.SphereGeometry(0.022 * S, 10, 8), matRubber);
        tweeter.scale.set(1, 1, 0.45);
        tweeter.position.set(0, 0.19 * S, 0.086 * S);
        const rearPort = makeMesh(`speaker_rear_port_${tag}`, makeRecessedPanel(0.09 * S, 0.032 * S, 0.016 * S, 0.010 * S, 0.012 * S, 0.004 * S), matRubber);
        rearPort.rotation.y = Math.PI;
        rearPort.position.set(0, 0.175 * S, -0.086 * S);
        spkGroup.add(isoPad, spkCab, woofer, tweeter, rearPort);
        animGroup.add(spkGroup);
    }
    wooferGeo.dispose();

    // 7. Optional Modular Broadcast Rig (Dual Monitors + Articulated Boom Mic + Key Light + On-Air Sign)
    if (hasBroadcastRig) {
        // 7a. Central Monitor Pole & Dual VESA Arms
        const poleZ = L.riserZ - L.riserD * 0.36;
        const poleBaseY = L.riserTopY - 0.012 * S;
        const poleTopY = L.riserTopY + 0.42 * S;
        const clampBlock = makeMesh('monitor_pole_clamp', makeRoundedBox(0.088 * S, 0.044 * S, 0.076 * S, 0.008 * S, 1, 2.5), matFrame);
        clampBlock.position.set(0, L.riserTopY + 0.016 * S, poleZ);
        animGroup.add(clampBlock);
        makeStrutBetween('monitor_main_pole', [0, poleBaseY, poleZ], [0, poleTopY, poleZ], 0.022 * S, matFrame, { parent: animGroup });

        const monCenterY = L.riserTopY + 0.30 * S;
        const mainMonX = -0.08 * S;
        const mainMonZ = L.riserZ + 0.02 * S;
        makeStrutBetween('monitor_arm_main', [0, monCenterY, poleZ], [mainMonX, monCenterY, mainMonZ - 0.025 * S], 0.015 * S, matTrim, { parent: animGroup });

        const mainW = 0.56 * S, mainH = 0.33 * S, mainD = 0.032 * S;
        const mainMon = markNamedPart(makeMesh('broadcast_monitor_main', bakeConvexEdgeHighlight(makeRoundedBox(mainW, mainH, mainD, 0.010 * S, 2, smooth)), matChassis));
        mainMon.position.set(mainMonX, monCenterY, mainMonZ);
        mainMon.rotation.x = -0.06;
        animGroup.add(mainMon);
        mountSurfaceDecal('broadcast_screen_main', mainMon, matScreenMain, [mainW * 0.92, mainH * 0.88], { face: '+z', surfaceOffset: 0.0045 * S });

        const vesaMain = makeMesh('monitor_vesa_plate_main', makeRoundedBox(0.11 * S, 0.11 * S, 0.018 * S, 0.005 * S, 1, 2.4), matFrame);
        vesaMain.position.set(mainMonX, monCenterY, mainMonZ - mainD * 0.5 - 0.006 * S);
        animGroup.add(vesaMain);

        // Secondary vertical portrait chat monitor on viewer-right (+X, hero asymmetry)
        const subMonX = mainMonX + mainW * 0.5 + 0.145 * S;
        const subMonZ = mainMonZ + 0.055 * S;
        makeStrutBetween('monitor_arm_chat', [0, monCenterY + 0.02 * S, poleZ], [subMonX, monCenterY + 0.02 * S, subMonZ - 0.025 * S], 0.014 * S, matTrim, { parent: animGroup });
        const subW = 0.24 * S, subH = 0.40 * S, subD = 0.030 * S;
        const subMon = markNamedPart(makeMesh('broadcast_monitor_chat', bakeConvexEdgeHighlight(makeRoundedBox(subW, subH, subD, 0.010 * S, 2, smooth)), matChassis));
        subMon.position.set(subMonX, monCenterY + 0.02 * S, subMonZ);
        subMon.rotation.set(-0.05, -0.34, 0);
        animGroup.add(subMon);
        mountSurfaceDecal('broadcast_screen_chat', subMon, matScreenChat, [subW * 0.88, subH * 0.90], { face: '+z', surfaceOffset: 0.0045 * S });

        // Compact webcam atop main monitor
        const camBody = makeMesh('stream_webcam_body', makeRoundedBox(0.088 * S, 0.034 * S, 0.040 * S, 0.008 * S, 2, smooth), matFrame);
        camBody.position.set(mainMonX, monCenterY + mainH * 0.5 + 0.022 * S, mainMonZ + 0.005 * S);
        const camLens = makeMesh('stream_webcam_lens', new THREE.CylinderGeometry(0.012 * S, 0.013 * S, 0.014 * S, 10), matGlass);
        camLens.rotation.x = Math.PI * 0.5;
        camLens.position.set(mainMonX, monCenterY + mainH * 0.5 + 0.022 * S, mainMonZ + 0.025 * S);
        animGroup.add(camBody, camLens);

        // 7b. Articulated Broadcast Boom Arm & Dynamic Podcast Microphone (rigid_pivot)
        const boomPivot = markNamedPart(mountPivotAtLocal('boom_arm_pivot', animGroup, [L.boomClampX, L.deskH, L.boomClampZ], {
            role: 'boom_arm_swing', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-45, 35] }, defaultOpenRatio: openAmount
        }));
        const boomOff = makeOffsetGroup(boomPivot, 'boom_arm_offset', { rot: [0, openAmount * 0.52, 0] });

        const boomClamp = makeMesh('boom_desk_clamp', makeRoundedBox(0.068 * S, 0.064 * S, 0.068 * S, 0.008 * S, 1, 2.5), matFrame);
        boomClamp.position.set(0, 0.012 * S, 0);
        const elbowPos = [0.06 * S, 0.38 * S, 0.14 * S];
        const tipPos = [0.24 * S, 0.30 * S, 0.44 * S];
        boomOff.add(boomClamp);
        makeStrutBetween('boom_lower_arm', [0, 0.035 * S, 0], elbowPos, 0.013 * S, matFrame, { parent: boomOff });
        makeStrutBetween('boom_upper_arm', elbowPos, tipPos, 0.011 * S, matFrame, { parent: boomOff });
        const elbowKnob = makeMesh('boom_elbow_joint', new THREE.SphereGeometry(0.022 * S, 10, 8), matTrim);
        elbowKnob.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        boomOff.add(elbowKnob);

        const rMic = 0.026 * S;
        const micGeo = makeLatheProfile([[0, 0], [rMic * 0.86, 0.006 * S], [rMic, 0.028 * S], [rMic, 0.115 * S], [rMic * 0.72, 0.142 * S], [0, 0.148 * S]], 12);
        const micBody = markNamedPart(makeMesh('podcast_broadcast_mic', micGeo, matAcoustic));
        micBody.position.set(tipPos[0], tipPos[1] - 0.025 * S, tipPos[2]);
        micBody.rotation.set(1.22, 0.25, -0.35);
        const micYoke = makeMesh('podcast_mic_yoke', makeRoundedBox(0.072 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5), matTrim);
        micYoke.position.set(tipPos[0], tipPos[1] - 0.005 * S, tipPos[2]);
        const micRing = makeMesh('podcast_mic_tally_ring', new THREE.CylinderGeometry(rMic * 1.04, rMic * 1.04, 0.010 * S, 12), matTally, false);
        micRing.position.set(tipPos[0] - 0.01 * S, tipPos[1] - 0.022 * S, tipPos[2] - 0.01 * S);
        micRing.rotation.copy(micBody.rotation);
        boomOff.add(micBody, micYoke, micRing);
        micGeo.dispose();

        // 7c. Key Light Stand & LED Panel (+X Rear Corner)
        const lightX = L.deskW * 0.36;
        const lightZ = L.riserZ - L.riserD * 0.34;
        const lightTopY = L.riserTopY + 0.56 * S;
        makeStrutBetween('key_light_pole', [lightX, L.riserTopY - 0.01 * S, lightZ], [lightX, lightTopY, lightZ], 0.014 * S, matFrame, { parent: animGroup });
        const keyLightHousing = markNamedPart(makeMesh('studio_key_light', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.028 * S, 0.012 * S, 2, smooth)), matFrame));
        keyLightHousing.position.set(lightX, lightTopY + 0.04 * S, lightZ + 0.015 * S);
        keyLightHousing.rotation.set(0.32, -0.38, 0);
        const keyLightFace = makeMesh('studio_key_light_diffuser', makeRoundedBox(0.205 * S, 0.125 * S, 0.008 * S, 0.004 * S, 1, 2.5), matGlow, false);
        keyLightFace.position.set(0, 0, 0.014 * S);
        keyLightHousing.add(keyLightFace);
        animGroup.add(keyLightHousing);

        // 7d. Tabletop ON-AIR Broadcast Tally Sign on Riser Center
        const onAirBox = markNamedPart(makeMesh('on_air_tally_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.072 * S, 0.042 * S, 0.008 * S, 2, smooth)), matFrame));
        onAirBox.position.set(0, L.riserTopY + 0.036 * S, L.riserZ + L.riserD * 0.28);
        animGroup.add(onAirBox);
        mountSurfaceDecal('on_air_tally_face', onAirBox, matOnAir, [0.156 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045 * S });
    }

    // 8. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0, L.riserTopY, L.riserZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cup_slot', animGroup, [-L.deskW * 0.34, L.deskH, 0.22 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_drawer_tray', type: 'box', parentNode: drawerOff, layer: 'prop' });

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