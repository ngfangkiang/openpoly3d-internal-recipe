// Asset: office_meeting_table | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'office_meeting_table',
    name: 'Office Meeting Table',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['meeting_table', 'openable_power_hub', 'surface_placement', 'conference_workstation'],
    sceneTags: ['meeting_table', 'conference', 'office', 'furniture', 'workstation', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'executive_walnut', options: ['executive_walnut', 'nordic_oak', 'obsidian_tech'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.70, max: 2.80, step: 0.15 },
        hasConferencePod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Walnut Boardroom', values: { colorway: 'executive_walnut', accentColor: '', widthSpan: 2.20, hasConferencePod: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Huddle Table', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.70, hasConferencePod: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Hub Conference', values: { colorway: 'obsidian_tech', accentColor: '', widthSpan: 2.80, hasConferencePod: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late-Night Strategy Room', values: { colorway: 'obsidian_tech', accentColor: '#00E5FF', widthSpan: 2.35, hasConferencePod: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Nordic Clean', values: { colorway: 'nordic_oak', accentColor: '#FF9E2C', widthSpan: 2.05, hasConferencePod: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'office_whiteboard_stand', 'executive_credenza_cabinet', 'smart_conference_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['executive_walnut', 'nordic_oak', 'obsidian_tech'], 'executive_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.80, 2.20);
    const hasConferencePod = options.hasConferencePod !== undefined ? Boolean(options.hasConferencePod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasConferencePod, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        executive_walnut: { wood: '#7C5130', frame: '#2E343E', trim: '#D4A24C', accent: '#36494E', ceramic: '#F4F1EA', cork: '#B88C5A', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D4B487', frame: '#4A5260', trim: '#C2CDD8', accent: '#2F6FD6', ceramic: '#FFF6E5', cork: '#C69D6B', glow: '#00E5FF' },
        obsidian_tech: { wood: '#3F4652', frame: '#232830', trim: '#B8C4D0', accent: '#C93B4B', ceramic: '#E8EEF5', cork: '#8F6C46', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.executive_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.75 * S,
        tableD: 1.08 * S,
        topThick: 0.056 * S,
        subFrameH: 0.052 * S,
        pedestalX: (widthSpan * 0.5 - 0.34) * S,
        footW: 0.11 * S,
        footH: 0.032 * S,
        footD: 0.78 * S,
        hubW: 0.44 * S,
        hubH: 0.044 * S,
        hubD: 0.18 * S,
        lidMaxRad: (82 * Math.PI) / 180,
        trayW: Math.max(0.76, widthSpan - 0.96) * S,
        trayH: 0.078 * S,
        trayD: 0.22 * S,
        rStrut: 0.021 * S,
        rRail: 0.018 * S,
        rPod: 0.088 * S,
        rMug: 0.038 * S,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matFrame = makeMat('mat_table_frame', 'metal_hardware', { color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, weathering: 'subtle' });
    const matTrim = makeMat('mat_table_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matAccent = makeMat('mat_table_accent', 'secondary_trim', { color: pal.accent, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matFabric = makeMat('mat_table_fabric', 'cloth_accent', { color: '#38404B', roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.04 });
    const matCork = makeMat('mat_table_cork', 'stone_mineral', { color: pal.cork, roughness: 0.88, metalness: 0.01, microKind: 'cork' });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalPortMat = makeCanvasDecal('decal_hub_ports', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B7785';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D8E2EC';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AC 240V   |   USB-C PD   |   HDMI', w * 0.5, h * 0.42, w - 28);
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.18, h * 0.62, w * 0.12, 16);
        ctx.fillStyle = '#9BA7B4';
        ctx.fillRect(w * 0.44, h * 0.62, w * 0.14, 16);
        ctx.fillRect(w * 0.68, h * 0.62, w * 0.14, 16);
    }, { width: 256, height: 128, transparent: false, roughness: 0.32, metalness: 0.12 });

    const decalPodMat = makeCanvasDecal('decal_conf_pod', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#252B34';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MIC', cx, cy - 28, w * 0.45);
        ctx.fillText('VOL +  -', cx, cy + 44, w * 0.55);
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy + 4, 12, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.10, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    const decalTabletMat = makeCanvasDecal('decal_room_tablet', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(20, 20, w - 40, 76);
        ctx.fillStyle = glowHex;
        ctx.fillRect(20, 20, 12, 76);
        ctx.fillStyle = '#F1F5F9';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('BOARDROOM A  ·  IN SESSION', 48, 68, w - 90);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '24px sans-serif';
        ctx.fillText('10:00 - 11:30  Q4 Product Roadmap Sync', 32, 146, w - 64);
        ctx.fillStyle = '#253347';
        ctx.fillRect(28, 176, w * 0.44, 118);
        ctx.fillRect(w * 0.50, 176, w * 0.44, 118);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('PRESENT', 54, 244, w * 0.36);
        ctx.fillStyle = '#E2E8F0';
        ctx.fillText('LIGHTS: AUTO', w * 0.53, 244, w * 0.38);
    }, { width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.08, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.80 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.executive_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_accent) matByName.mat_table_accent.color.set(p.accent);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_cork) matByName.mat_table_cork.color.set(p.cork);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.30);
            setNightEmissive(matByName.mat_table_glow, g, 1.55);
        }
    });

    // 1. Primary Sculpted Boat-Shaped Tabletop + Architectural Subframe
    const halfW = L.tableW * 0.5;
    const halfD = L.tableD * 0.5;
    const endD = halfD * 0.84;
    const topProfile = [
        [-halfW, -endD],
        [-halfW * 0.45, -halfD],
        [halfW * 0.45, -halfD],
        [halfW, -endD],
        [halfW, endD],
        [halfW * 0.45, halfD],
        [-halfW * 0.45, halfD],
        [-halfW, endD]
    ];
    const topGeo = makeBeveledExtrude(topProfile, L.topThick - 0.016 * S, 0.008 * S, {
        axis: 'y', cornerRadius: 0.16 * S, cornerSegments: 4, bevelSegments: 2, bevelDepth: 0.008 * S
    });
    const tabletop = markNamedPart(makeMesh('table_top_slab', topGeo, matWood));
    tabletop.position.set(0, L.tableH - L.topThick * 0.5, 0);

    const subFrameY = L.tableH - L.topThick - L.subFrameH * 0.5 + 0.010 * S;
    const subFrame = markNamedPart(makeMesh('table_subframe', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.30 * S, L.subFrameH, L.tableD - 0.32 * S, 0.014 * S, 2, L.smoothness)), matFrame));
    subFrame.position.set(0, subFrameY, 0);

    const topGroup = makeGroup('table_top_assembly');
    topGroup.add(tabletop, subFrame);

    for (const sgn of [-1, 1]) {
        const edgeAccent = makeMesh(`table_trim_strip_${sgn > 0 ? 'f' : 'b'}`, makeRoundedBox(L.tableW * 0.52, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5), matTrim);
        edgeAccent.position.set(0, subFrameY, sgn * ((L.tableD - 0.32 * S) * 0.5 + 0.004 * S));
        topGroup.add(edgeAccent);
    }
    animGroup.add(topGroup);

    // 2. Under-Table Cable Trough & Structural Spine Rails (4-View & Back-3/4 Polish)
    const trayY = subFrameY - L.subFrameH * 0.5 - L.trayH * 0.5 + 0.008 * S;
    const cableTray = markNamedPart(makeMesh('under_cable_tray', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' }), matFrame));
    cableTray.position.set(0, trayY, 0);
    animGroup.add(cableTray);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const railZ = sz * 0.22 * S;
        makeStrutBetween(`spine_rail_${tag}`, [-L.pedestalX, subFrameY - 0.025 * S, railZ], [L.pedestalX, subFrameY - 0.025 * S, railZ], L.rRail, matFrame, { parent: animGroup, embed: 0.020 * S });
        const baffle = makeMesh(`modesty_baffle_${tag}`, makeRecessedPanel(L.trayW * 0.86, 0.095 * S, 0.020 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: sz > 0 ? '+z' : '-z' }), matFabric);
        baffle.position.set(0, trayY - 0.055 * S, sz * (L.trayD * 0.5 + 0.012 * S));
        animGroup.add(baffle);
    }

    // 3. Sculpted A-Frame Sled Pedestal Legs + Vertical Cable Risers
    const pedestalGroups = [];
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pedestalX;
        const pedGroup = makeGroup(`pedestal_${tag}_group`);

        const foot = markNamedPart(makeMesh(`pedestal_foot_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.012 * S, 2, L.smoothness)), matFrame));
        foot.position.set(px, L.footH * 0.5 + 0.008 * S, 0);
        pedGroup.add(foot);

        const footCap = makeMesh(`pedestal_foot_trim_${tag}`, makeRoundedBox(L.footW * 0.68, 0.010 * S, L.footD * 0.88, 0.004 * S, 1, 2.5), matTrim);
        footCap.position.set(px, L.footH + 0.010 * S, 0);
        pedGroup.add(footCap);

        const glideGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.014 * S], [0, 0.014 * S]], 10);
        for (const sz of [-1, 1]) {
            const gTag = sz > 0 ? 'f' : 'b';
            const glide = makeMesh(`pedestal_glide_${tag}_${gTag}`, glideGeo, matAccent);
            glide.position.set(px, 0, sz * (L.footD * 0.5 - 0.07 * S));
            pedGroup.add(glide);

            makeStrutBetween(
                `leg_strut_${tag}_${gTag}`,
                [px, L.footH + 0.004 * S, sz * (L.footD * 0.5 - 0.08 * S)],
                [px, subFrameY + 0.006 * S, sz * 0.22 * S],
                L.rStrut, matFrame, { parent: pedGroup, embed: 0.020 * S }
            );
        }
        glideGeo.dispose();

        const riserH = subFrameY - L.footH - 0.016 * S;
        const riser = markNamedPart(makeMesh(`cable_riser_${tag}`, makeRecessedPanel(0.068 * S, riserH, 0.14 * S, 0.014 * S, 0.018 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matFrame));
        riser.position.set(px, L.footH + riserH * 0.5 + 0.008 * S, 0);
        pedGroup.add(riser);

        const yoke = makeMesh(`pedestal_yoke_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.036 * S, 0.56 * S, 0.010 * S, 2, L.smoothness)), matFrame);
        yoke.position.set(px, subFrameY - 0.010 * S, 0);
        pedGroup.add(yoke);

        animGroup.add(pedGroup);
        pedestalGroups.push({ tag, group: pedGroup });
    }

    // 4. Recessed Central Power & AV Hub + Hinged Lid (`lid_pivot`)
    const hubBezel = markNamedPart(makeMesh('power_hub_bezel', makeRecessedPanel(L.hubW, L.hubH, L.hubD, 0.020 * S, L.hubH * 0.74, 0.006 * S, { upAxis: '+y' }), matTrim));
    hubBezel.position.set(0, L.tableH - L.hubH * 0.5 + 0.006 * S, 0);
    animGroup.add(hubBezel);

    const portBlock = makeMesh('power_hub_ports', makeRoundedBox(L.hubW - 0.064 * S, 0.016 * S, L.hubD - 0.064 * S, 0.004 * S, 1, 2.5), matFrame);
    portBlock.position.set(0, L.tableH - L.hubH * 0.52, 0);
    animGroup.add(portBlock);
    mountSurfaceDecal('power_hub_port_legend', portBlock, decalPortMat, [L.hubW - 0.076 * S, L.hubD - 0.076 * S], { face: '+y', surfaceOffset: 0.0045 });

    const hubLed = makeMesh('power_hub_status_led', makeRoundedBox(0.085 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
    hubLed.position.set(-L.hubW * 0.32, L.tableH - L.hubH * 0.34, L.hubD * 0.24);
    animGroup.add(hubLed);

    const hingeZ = -L.hubD * 0.5 + 0.016 * S;
    const hingeY = L.tableH + 0.006 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.lidMaxRad, 0, 0] });

    const lidPanelW = L.hubW - 0.024 * S;
    const lidPanelD = L.hubD - 0.024 * S;
    const lidPanel = markNamedPart(makeMesh('power_hub_lid', bakeConvexEdgeHighlight(makeRoundedBox(lidPanelW, 0.012 * S, lidPanelD, 0.004 * S, 2, 2.5)), matTrim));
    lidPanel.position.set(0, 0.006 * S, lidPanelD * 0.5 - 0.004 * S);
    const lidInlay = makeMesh('power_hub_lid_inlay', makeRoundedBox(lidPanelW - 0.036 * S, 0.008 * S, lidPanelD - 0.036 * S, 0.003 * S, 1, 2.5), matWood);
    lidInlay.position.set(0, 0.010 * S, lidPanelD * 0.5 - 0.004 * S);
    const lidTab = makeMesh('power_hub_lid_tab', makeRoundedBox(0.072 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matFrame);
    lidTab.position.set(0, 0.012 * S, lidPanelD - 0.012 * S);
    lidOff.add(lidPanel, lidInlay, lidTab);

    const knuckleGeo = makeLatheProfile([[0, -0.016 * S], [0.007 * S, -0.016 * S], [0.007 * S, 0.016 * S], [0, 0.016 * S]], 8);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const kn = makeMesh(`hub_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matFrame);
        kn.position.set(sx * (lidPanelW * 0.34), hingeY + 0.002 * S, hingeZ);
        animGroup.add(kn);
    }
    knuckleGeo.dispose();

    // 5. Optional Conference Technology & Executive Meeting Props (`hasConferencePod`)
    if (hasConferencePod) {
        // Smart Conference Speakerphone Puck (left of hub for balanced asymmetry)
        const podX = -L.tableW * 0.24;
        const podZ = 0.05 * S;
        const podBaseGeo = makeLatheProfile([[0, 0], [L.rPod, 0], [L.rPod * 0.96, 0.018 * S], [L.rPod * 0.78, 0.036 * S], [0, 0.036 * S]], 16);
        const podBody = markNamedPart(makeMesh('conf_pod_body', podBaseGeo, matFabric));
        podBody.position.set(podX, L.tableH, podZ);
        const podTrimGeo = makeLatheProfile([[0, 0], [L.rPod * 1.02, 0], [L.rPod * 1.02, 0.010 * S], [0, 0.010 * S]], 16);
        const podTrim = makeMesh('conf_pod_base_ring', podTrimGeo, matTrim);
        podTrim.position.set(podX, L.tableH, podZ);
        const podLedGeo = makeLatheProfile([[0, 0.034 * S], [L.rPod * 0.80, 0.034 * S], [L.rPod * 0.76, 0.040 * S], [0, 0.040 * S]], 16);
        const podLed = makeMesh('conf_pod_led_ring', podLedGeo, matGlow, false);
        podLed.position.set(podX, L.tableH, podZ);
        animGroup.add(podBody, podTrim, podLed);
        mountSurfaceDecal('conf_pod_ui_decal', podBody, decalPodMat, [L.rPod * 1.42, L.rPod * 1.42], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });
        podBaseGeo.dispose();
        podTrimGeo.dispose();
        podLedGeo.dispose();

        // Room-Booking Control Tablet on Angled Aluminum Stand (right-rear)
        const tabGroup = makeGroup('ctrl_tablet_group');
        tabGroup.position.set(L.tableW * 0.26, L.tableH, -0.14 * S);
        tabGroup.rotation.y = -0.32;
        const tabBase = makeMesh('ctrl_tablet_stand', makeRoundedBox(0.14 * S, 0.014 * S, 0.11 * S, 0.005 * S, 1, 2.5), matTrim);
        tabBase.position.set(0, 0.007 * S, 0);
        const tabNeck = makeMesh('ctrl_tablet_neck', makeRoundedBox(0.056 * S, 0.052 * S, 0.016 * S, 0.004 * S, 1, 2.5), matFrame);
        tabNeck.position.set(0, 0.034 * S, -0.018 * S);
        tabNeck.rotation.x = -0.35;
        const tabBody = markNamedPart(makeMesh('ctrl_tablet_body', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.016 * S, 0.008 * S, 2, 2.5)), matFrame));
        tabBody.position.set(0, 0.088 * S, 0.006 * S);
        tabBody.rotation.x = -0.58;
        tabGroup.add(tabBase, tabNeck, tabBody);
        animGroup.add(tabGroup);
        mountSurfaceDecal('ctrl_tablet_screen', tabBody, decalTabletMat, [0.194 * S, 0.118 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Executive Leather Portfolio + Brass Pen (front-left)
        const nbGroup = makeGroup('meeting_notebook_group');
        nbGroup.position.set(-L.tableW * 0.28, L.tableH, 0.28 * S);
        nbGroup.rotation.y = 0.09;
        const notebook = makeMesh('meeting_notebook', makeRoundedBox(0.22 * S, 0.016 * S, 0.28 * S, 0.006 * S, 2, 2.5), matAccent);
        notebook.position.set(0, 0.008 * S, 0);
        const nbPages = makeMesh('meeting_notebook_pages', makeRoundedBox(0.205 * S, 0.011 * S, 0.265 * S, 0.003 * S, 1, 2.5), matCeramic);
        nbPages.position.set(0.004 * S, 0.008 * S, 0);
        const penGeo = makeLatheProfile([[0, 0], [0.005 * S, 0.016 * S], [0.006 * S, 0.14 * S], [0, 0.145 * S]], 8);
        penGeo.rotateX(Math.PI * 0.5);
        const pen = makeMesh('meeting_pen', penGeo, matTrim);
        pen.position.set(0.135 * S, 0.006 * S, -0.06 * S);
        pen.rotation.y = -0.14;
        nbGroup.add(notebook, nbPages, pen);
        animGroup.add(nbGroup);
        penGeo.dispose();

        // Ceramic Coffee Mug on Cork Coaster (front-right)
        const mugX = L.tableW * 0.19;
        const mugZ = 0.26 * S;
        const coasterGeo = makeLatheProfile([[0, 0], [L.rMug * 1.38, 0], [L.rMug * 1.34, 0.008 * S], [0, 0.008 * S]], 12);
        const coaster = makeMesh('meeting_coaster', coasterGeo, matCork);
        coaster.position.set(mugX, L.tableH, mugZ);
        const mugGeo = makeLatheProfile([[0, 0], [L.rMug * 0.92, 0], [L.rMug, 0.088 * S], [L.rMug * 0.86, 0.092 * S], [L.rMug * 0.80, 0.014 * S], [0, 0.014 * S]], 12);
        const mug = makeMesh('meeting_mug', mugGeo, matCeramic);
        mug.position.set(mugX, L.tableH + 0.006 * S, mugZ);
        const handleGeo = makeTaperedTube([
            [L.rMug * 0.86, 0.072 * S, 0],
            [L.rMug * 1.46, 0.062 * S, 0],
            [L.rMug * 1.46, 0.028 * S, 0],
            [L.rMug * 0.84, 0.022 * S, 0]
        ], 0.006 * S, 10, 8);
        const mugHandle = makeMesh('meeting_mug_handle', handleGeo, matCeramic);
        mugHandle.position.set(mugX, L.tableH + 0.006 * S, mugZ);
        mugHandle.rotation.y = 0.45;
        animGroup.add(coaster, mug, mugHandle);
        coasterGeo.dispose();
        mugGeo.dispose();
        handleGeo.dispose();
    }

    // 6. Standard Blind-Plug Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.tableH - L.hubH * 0.36, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, 0.014 * S, lidPanelD * 0.5 - 0.004 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const seatOffsetX = L.tableW * 0.26;
    const seatOffsetZ = L.tableD * 0.5 + 0.36 * S;
    addSocket('seat_point_1', animGroup, [-seatOffsetX, 0, seatOffsetZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [seatOffsetX, 0, seatOffsetZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_3', animGroup, [-seatOffsetX, 0, -seatOffsetZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_4', animGroup, [seatOffsetX, 0, -seatOffsetZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(topGroup, { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    for (const p of pedestalGroups) {
        addAutoCollider(p.group, { name: `col_pedestal_${p.tag}`, type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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