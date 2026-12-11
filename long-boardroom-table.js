// Asset: long_boardroom_table | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'long_boardroom_table',
    name: 'Long Boardroom Table',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['conference_table', 'openable_hatch', 'surface_placement', 'cable_management'],
    sceneTags: ['boardroom', 'conference_table', 'furniture', 'office', 'executive', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'obsidian_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 3.20, min: 2.40, max: 4.00, step: 0.20 },
        hasConferencePod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Walnut Boardroom', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 3.20, hasConferencePod: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Meeting', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 2.40, hasConferencePod: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Obsidian Council', values: { colorway: 'obsidian_slate', accentColor: '', widthSpan: 4.00, hasConferencePod: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Briefing', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 3.40, hasConferencePod: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Oak Studio Table', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 3.00, hasConferencePod: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['executive_ergonomic_chair', 'boardroom_av_credenza', 'glass_conference_whiteboard', 'minimalist_pendant_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'obsidian_slate'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.40, 4.00, 3.20);
    const hasConferencePod = options.hasConferencePod !== undefined ? Boolean(options.hasConferencePod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasConferencePod, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7A4F2B', woodDark: '#56361D', trim: '#D4A24C', frame: '#2E343E', leather: '#334640', folio: '#4E5866', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D6B68A', woodDark: '#B39164', trim: '#B8C4D0', frame: '#47505E', leather: '#2F6FD6', folio: '#3C4654', glow: '#00E5FF' },
        obsidian_slate: { wood: '#3E4550', woodDark: '#2A3039', trim: '#C6D0DA', frame: '#1E222A', leather: '#8E323E', folio: '#2E3540', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCenterPed = widthSpan >= 3.60;
    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.75 * S,
        tableD: 1.24 * S,
        topThick: 0.058 * S,
        spineHalfD: 0.105 * S,
        subFrameH: 0.068 * S,
        pedW: 0.28 * S,
        pedD: 0.64 * S,
        plinthH: 0.044 * S,
        glideH: 0.016 * S,
        pedX: widthSpan * 0.33 * S,
        hatchX: widthSpan * 0.22 * S,
        bayW: 0.36 * S,
        bayD: 0.188 * S,
        bayDepth: 0.052 * S,
        rGlide: 0.024 * S,
        rStrut: 0.019 * S,
        rPod: 0.125 * S,
        rMic: 0.036 * S,
        rCarafe: 0.042 * S,
        rTumbler: 0.026 * S,
        smooth: roleProfile ? roleProfile.smoothness : 2.5,
        hasCenterPed: hasCenterPed ? 1 : 0
    });

    const matWood = makeMat('mat_boardroom_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.02 });
    const matWoodDark = makeMat('mat_boardroom_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.72, metalness: 0.02 });
    const matTrim = makeMat('mat_boardroom_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_boardroom_frame', 'primary_surface', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matLeather = makeMat('mat_boardroom_leather', 'secondary_trim', { color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matFolio = makeMat('mat_boardroom_folio', 'cloth_accent', { color: pal.folio, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_boardroom_glass', 'glass_clear', {
        color: '#A8DEF5', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_boardroom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_conference_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0E1621';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('BOARDROOM A', 28, 56, w - 180);
        ctx.fillStyle = '#DCE8F5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('09:30', w - 28, 56, 130);
        ctx.fillStyle = '#253548';
        ctx.fillRect(28, 78, w - 56, 4);
        const bars = [26, 48, 72, 54, 86, 64, 40, 78, 90, 52, 34, 62, 44, 28];
        const bw = (w - 96) / bars.length;
        ctx.fillStyle = glowHex;
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i];
            ctx.fillRect(48 + i * bw, 178 - bh * 0.5, bw * 0.62, bh);
        }
        ctx.fillStyle = '#22C55E';
        ctx.beginPath();
        ctx.arc(48, h - 34, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#BFD3E8';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CONNECTED · 4K AV', 70, h - 26, w - 110);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08,
        transparent: false, emissive: glowHex,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boardroom_wood) matByName.mat_boardroom_wood.color.set(p.wood);
        if (matByName.mat_boardroom_wood_dark) matByName.mat_boardroom_wood_dark.color.set(p.woodDark);
        if (matByName.mat_boardroom_trim) matByName.mat_boardroom_trim.color.set(p.trim);
        if (matByName.mat_boardroom_frame) matByName.mat_boardroom_frame.color.set(p.frame);
        if (matByName.mat_boardroom_leather) matByName.mat_boardroom_leather.color.set(p.leather);
        if (matByName.mat_boardroom_folio) matByName.mat_boardroom_folio.color.set(p.folio);
        if (matByName.mat_boardroom_glow) {
            matByName.mat_boardroom_glow.color.set(g);
            setDayEmissive(matByName.mat_boardroom_glow, g, 0.22);
            setNightEmissive(matByName.mat_boardroom_glow, g, 1.45);
        }
        if (matByName.mat_conference_screen) {
            setDayEmissive(matByName.mat_conference_screen, g, 0.25);
            setNightEmissive(matByName.mat_conference_screen, g, 1.25);
        }
    });

    // 1. Primary Tabletop: Twin book-matched boat-shaped wood slabs flanking the recessed utility spine
    const halfW = L.tableW * 0.5;
    const halfD = L.tableD * 0.5;
    const arcPts = [[-halfW, L.spineHalfD], [halfW, L.spineHalfD]];
    const arcSteps = 10;
    for (let i = 0; i <= arcSteps; i++) {
        const t = 1 - (2 * i) / arcSteps;
        const x = t * halfW;
        const z = halfD - (L.tableD * 0.115) * (t * t);
        arcPts.push([x, z]);
    }
    const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts, L.topThick, 0.010 * S, {
        axis: 'y', cornerRadius: 0.045 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    }));
    const topY = L.tableH - L.topThick * 0.5;
    const slabFront = markNamedPart(makeMesh('tabletop_slab_front', slabGeo, matWood));
    slabFront.position.set(0, topY, 0);
    const slabRear = markNamedPart(makeMesh('tabletop_slab_rear', slabGeo, matWood));
    slabRear.position.set(0, topY, 0);
    slabRear.rotation.y = Math.PI;
    animGroup.add(slabFront, slabRear);
    slabGeo.dispose();

    // Central recessed metallic utility spine deck & curved end trim caps
    const spineDeckH = L.topThick - 0.010 * S;
    const spineDeck = markNamedPart(makeMesh(
        'tabletop_spine_deck',
        makeRoundedBox(L.tableW - 0.04 * S, spineDeckH, L.spineHalfD * 2.02, 0.008 * S, 2, L.smooth),
        matFrame
    ));
    spineDeck.position.set(0, L.tableH - 0.010 * S - spineDeckH * 0.5, 0);
    animGroup.add(spineDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const endCap = makeMesh(
            `tabletop_end_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.topThick * 0.78, L.spineHalfD * 2.25, 0.009 * S, 2, L.smooth)),
            matTrim
        );
        endCap.position.set(sgn * (halfW - 0.008 * S), topY - 0.002 * S, 0);
        animGroup.add(endCap);
    }

    // 2. Twin Recessed AV/Power Grommet Bays + Hinged Flip-Up Lids (hinge_mechanism)
    const hatchSpecs = [
        { x: -L.hatchX, pivotName: 'lid_pivot', offName: 'lid_open_offset', tag: 'l' },
        { x: L.hatchX, pivotName: 'lid_r_pivot', offName: 'lid_r_open_offset', tag: 'r' }
    ];
    let primaryLidOffset = null;
    const bayTopY = L.tableH - 0.006 * S;
    for (const hs of hatchSpecs) {
        const bayBox = markNamedPart(makeMesh(
            `av_bay_recess_${hs.tag}`,
            makeRecessedPanel(L.bayW, L.bayDepth, L.bayD, 0.016 * S, L.bayDepth - 0.010 * S, 0.004 * S, { upAxis: '+y' }),
            matFrame
        ));
        bayBox.position.set(hs.x, bayTopY - L.bayDepth * 0.5, 0);
        animGroup.add(bayBox);

        const bezelTrim = makeMesh(
            `av_bay_bezel_${hs.tag}`,
            makeRoundedBox(L.bayW + 0.018 * S, 0.008 * S, L.bayD + 0.018 * S, 0.003 * S, 1, 2.6),
            matTrim
        );
        bezelTrim.position.set(hs.x, L.tableH - 0.009 * S, 0);
        animGroup.add(bezelTrim);

        // Interior 3D power outlets, USB/HDMI jacks, and subtle LED indicator bar
        const floorY = bayTopY - (L.bayDepth - 0.010 * S);
        for (let p = 0; p < 3; p++) {
            const px = hs.x + (p - 1) * 0.088 * S;
            const socketBlock = makeMesh(
                `av_outlet_${hs.tag}_${p + 1}`,
                makeRoundedBox(0.056 * S, 0.014 * S, 0.052 * S, 0.004 * S, 1, 2.6),
                p === 1 ? matTrim : matWoodDark
            );
            socketBlock.position.set(px, floorY + 0.007 * S, 0.012 * S);
            animGroup.add(socketBlock);
        }
        const bayLed = makeMesh(
            `av_bay_led_${hs.tag}`,
            makeRoundedBox(L.bayW - 0.055 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.6),
            matGlow,
            false
        );
        bayLed.position.set(hs.x, floorY + 0.006 * S, -L.bayD * 0.30);
        animGroup.add(bayLed);

        // Hinged flip-up lid anchored at upper-rear rim (Z < 0)
        const lidPivot = markNamedPart(mountPivotAtLocal(hs.pivotName, animGroup, [hs.x, L.tableH - 0.003 * S, -L.bayD * 0.5 + 0.008 * S], {
            role: 'hatch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
        }));
        const lidOff = makeOffsetGroup(lidPivot, hs.offName, { rot: [-openAmount * 1.48, 0, 0] });
        if (hs.tag === 'l') primaryLidOffset = lidOff;

        const lidLenZ = L.bayD - 0.016 * S;
        const lidPanel = markNamedPart(makeMesh(
            `av_hatch_lid_${hs.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.016 * S, 0.009 * S, lidLenZ, 0.004 * S, 2, 2.5)),
            matTrim
        ));
        lidPanel.position.set(0, 0, lidLenZ * 0.5);
        const lidPull = makeMesh(
            `av_hatch_pull_${hs.tag}`,
            makeRoundedBox(0.085 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.6),
            matFrame
        );
        lidPull.position.set(0, 0.005 * S, lidLenZ - 0.022 * S);
        lidOff.add(lidPanel, lidPull);
    }

    // 3. Continuous Under-Apron Structural Sub-Frame, Suspended Cable Raceway & Under-Glow
    const subFrameY = L.tableH - L.topThick - L.subFrameH * 0.5 + 0.010 * S;
    const subFrame = markNamedPart(makeMesh(
        'table_under_subframe',
        makeRoundedBox(L.tableW * 0.80, L.subFrameH, L.pedD * 0.88, 0.014 * S, 2, L.smooth),
        matFrame
    ));
    subFrame.position.set(0, subFrameY, 0);
    animGroup.add(subFrame);

    const underCableTray = makeMesh(
        'table_under_cable_raceway',
        makeRecessedPanel(L.pedX * 1.80, 0.072 * S, 0.16 * S, 0.014 * S, 0.056 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    );
    underCableTray.position.set(0, subFrameY - L.subFrameH * 0.5 - 0.024 * S, 0);
    animGroup.add(underCableTray);

    const underGlowBar = makeMesh(
        'table_under_ambient_strip',
        makeRoundedBox(L.pedX * 1.45, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.6),
        matGlow,
        false
    );
    underGlowBar.position.set(0, subFrameY - L.subFrameH * 0.5 - 0.060 * S, 0);
    animGroup.add(underGlowBar);

    // 4. Sculpted Architectural Pedestals (2 or 3 based on widthSpan) with Front & Rear Service Panels
    const pedPositions = hasCenterPed ? [-L.pedX, 0, L.pedX] : [-L.pedX, L.pedX];
    const colBotY = L.glideH + L.plinthH - 0.008 * S;
    const colTopY = subFrameY + 0.010 * S;
    const colH = colTopY - colBotY;
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rGlide, 0], [L.rGlide * 0.92, L.glideH * 0.65], [L.rGlide * 0.72, L.glideH + 0.008 * S], [0, L.glideH + 0.008 * S]
    ], 10);

    for (const [idx, px] of pedPositions.entries()) {
        const tag = hasCenterPed ? (idx === 0 ? 'l' : idx === 1 ? 'c' : 'r') : (idx === 0 ? 'l' : 'r');
        const plinth = markNamedPart(makeMesh(
            `pedestal_plinth_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.07 * S, L.plinthH, L.pedD + 0.14 * S, 0.014 * S, 2, L.smooth)),
            matFrame
        ));
        plinth.position.set(px, L.glideH + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        for (const gx of [-1, 1]) {
            for (const gz of [-1, 1]) {
                const foot = makeMesh(`pedestal_glide_${tag}_${gx > 0 ? 'a' : 'b'}_${gz > 0 ? 'f' : 'r'}`, glideGeo, matTrim);
                foot.position.set(px + gx * (L.pedW * 0.42), 0, gz * (L.pedD * 0.48));
                animGroup.add(foot);
            }
        }

        const column = markNamedPart(makeMesh(
            `pedestal_column_${tag}`,
            makeRoundedBox(L.pedW, colH, L.pedD, 0.022 * S, 2, L.smooth, 0.92),
            matWoodDark
        ));
        column.position.set(px, colBotY + colH * 0.5, 0);
        animGroup.add(column);

        const botCollar = makeMesh(
            `pedestal_collar_bot_${tag}`,
            makeRoundedBox(L.pedW + 0.020 * S, 0.024 * S, L.pedD + 0.020 * S, 0.008 * S, 1, 2.6),
            matTrim
        );
        botCollar.position.set(px, colBotY + 0.022 * S, 0);
        const topCollar = makeMesh(
            `pedestal_collar_top_${tag}`,
            makeRoundedBox(L.pedW * 0.94 + 0.020 * S, 0.024 * S, L.pedD * 0.94 + 0.020 * S, 0.008 * S, 1, 2.6),
            matTrim
        );
        topCollar.position.set(px, colTopY - 0.036 * S, 0);
        animGroup.add(botCollar, topCollar);

        // Recessed front (+Z) & rear (-Z) cable-access panels on every pedestal
        for (const fz of [1, -1]) {
            const faceTag = fz > 0 ? 'front' : 'rear';
            const panel = makeMesh(
                `pedestal_panel_${tag}_${faceTag}`,
                makeRecessedPanel(L.pedW * 0.68, colH * 0.66, 0.022 * S, 0.018 * S, 0.012 * S, 0.004 * S),
                matFrame
            );
            panel.position.set(px, colBotY + colH * 0.5, fz * (L.pedD * 0.475));
            if (fz < 0) panel.rotation.y = Math.PI;
            animGroup.add(panel);
        }
    }
    glideGeo.dispose();

    // Twin continuous brushed-metal lower stretcher rails linking pedestals
    for (const sz of [-1, 1]) {
        const zRail = sz * 0.15 * S;
        makeStrutBetween(
            `table_stretcher_${sz > 0 ? 'front' : 'rear'}`,
            [-L.pedX, 0.20 * S, zRail],
            [L.pedX, 0.20 * S, zRail],
            L.rStrut,
            matTrim,
            { parent: animGroup, embed: 0.025 * S }
        );
    }

    // 5. Optional Conference Speakerphone Pod, Satellite Mics, Executive Blotters & Carafe Set
    if (hasConferencePod) {
        const podBaseY = L.tableH - 0.010 * S;
        const podGeo = makeLatheProfile([
            [0, 0], [L.rPod, 0], [L.rPod * 1.02, 0.014 * S],
            [L.rPod * 0.90, 0.038 * S], [L.rPod * 0.68, 0.046 * S], [0, 0.046 * S]
        ], 16);
        const podBody = markNamedPart(makeMesh('conference_pod_body', podGeo, matFrame));
        podBody.position.set(0, podBaseY, 0);
        const podRing = makeMesh(
            'conference_pod_glow_ring',
            makeLatheProfile([[0, 0], [L.rPod * 1.03, 0], [L.rPod * 1.03, 0.007 * S], [0, 0.007 * S]], 16),
            matGlow,
            false
        );
        podRing.position.set(0, podBaseY + 0.010 * S, 0);
        animGroup.add(podBody, podRing);
        podGeo.dispose();

        // Angled touchscreen bezel + 512px AV telemetry UI decal
        const screenBezel = markNamedPart(makeMesh(
            'conference_pod_screen_bezel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.082 * S, 0.016 * S, 0.006 * S, 2, 2.5)),
            matFrame
        ));
        screenBezel.position.set(0, podBaseY + 0.056 * S, 0.026 * S);
        screenBezel.rotation.x = -0.78;
        animGroup.add(screenBezel);
        mountSurfaceDecal('conference_pod_screen_ui', screenBezel, matScreenDecal, [0.128 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: screenBezel
        });

        // Twin satellite boundary microphones
        const micGeo = makeLatheProfile([
            [0, 0], [L.rMic, 0], [L.rMic * 0.94, 0.012 * S], [L.rMic * 0.62, 0.022 * S], [0, 0.022 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const mic = makeMesh(`conference_sat_mic_${sgn < 0 ? 'l' : 'r'}`, micGeo, matFrame);
            mic.position.set(sgn * (L.tableW * 0.34), L.tableH - 0.002 * S, sgn * 0.19 * S);
            const micDot = makeMesh(`conference_sat_mic_led_${sgn < 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.6), matGlow, false);
            micDot.position.set(sgn * (L.tableW * 0.34), L.tableH + 0.021 * S, sgn * 0.19 * S);
            animGroup.add(mic, micDot);
        }
        micGeo.dispose();

        // Executive stitched leather blotter pads + micro-tilted presentation folios
        const blotterXs = [-L.tableW * 0.24, L.tableW * 0.24];
        for (const [bi, bx] of blotterXs.entries()) {
            for (const sz of [1, -1]) {
                const tag = `${bi === 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const pad = makeMesh(
                    `executive_blotter_${tag}`,
                    makeRoundedBox(0.54 * S, 0.007 * S, 0.30 * S, 0.004 * S, 1, 2.6),
                    matLeather
                );
                pad.position.set(bx, L.tableH + 0.002 * S, sz * 0.36 * S);
                animGroup.add(pad);
            }
        }
        const folioL = makeMesh('executive_folio_l', makeRoundedBox(0.24 * S, 0.014 * S, 0.31 * S, 0.005 * S, 1, 2.6), matFolio);
        folioL.position.set(-L.tableW * 0.26, L.tableH + 0.011 * S, 0.35 * S);
        folioL.rotation.y = (rand() - 0.5) * 0.10 + 0.06;
        const folioR = makeMesh('executive_folio_r', makeRoundedBox(0.24 * S, 0.014 * S, 0.31 * S, 0.005 * S, 1, 2.6), matFolio);
        folioR.position.set(L.tableW * 0.22, L.tableH + 0.011 * S, -0.35 * S);
        folioR.rotation.y = (rand() - 0.5) * 0.10 - 0.08;
        animGroup.add(folioL, folioR);

        // Asymmetric hospitality coaster tray + glass water carafe & twin tumblers
        const trayX = L.tableW * 0.10, trayZ = 0.33 * S;
        const tray = makeMesh('hospitality_tray', makeRoundedBox(0.22 * S, 0.010 * S, 0.15 * S, 0.005 * S, 1, 2.6), matTrim);
        tray.position.set(trayX, L.tableH + 0.003 * S, trayZ);
        tray.rotation.y = -0.05;
        const carafeGeo = makeLatheProfile([
            [0, 0], [L.rCarafe, 0], [L.rCarafe * 1.06, 0.045 * S],
            [L.rCarafe * 0.70, 0.135 * S], [L.rCarafe * 0.54, 0.185 * S], [L.rCarafe * 0.62, 0.215 * S], [0, 0.215 * S]
        ], 14);
        const carafe = makeMesh('hospitality_carafe', carafeGeo, matGlass);
        carafe.position.set(trayX - 0.048 * S, L.tableH + 0.007 * S, trayZ);
        const tumblerGeo = makeLatheProfile([
            [0, 0], [L.rTumbler * 0.86, 0], [L.rTumbler, 0.082 * S], [0, 0.082 * S]
        ], 12);
        const tumbler1 = makeMesh('hospitality_tumbler_1', tumblerGeo, matGlass);
        tumbler1.position.set(trayX + 0.036 * S, L.tableH + 0.007 * S, trayZ - 0.026 * S);
        const tumbler2 = makeMesh('hospitality_tumbler_2', tumblerGeo, matGlass);
        tumbler2.position.set(trayX + 0.044 * S, L.tableH + 0.007 * S, trayZ + 0.032 * S);
        animGroup.add(tray, carafe, tumbler1, tumbler2);
        carafeGeo.dispose();
        tumblerGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [-L.hatchX, bayTopY - L.bayDepth + 0.016 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', primaryLidOffset || animGroup, [0, 0.006 * S, (L.bayD - 0.016 * S) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.24, L.tableH, 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.24, L.tableH, 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_3', animGroup, [0, L.tableH, -0.36 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_boardroom_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}