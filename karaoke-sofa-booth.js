// Asset: karaoke_sofa_booth | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: #10 ergonomic_furniture (seating_lounge) | Rig: hinge_mechanism
// Features: Acoustic wrap-around KTV booth, channel-tufted sofa, sliding mic drawer, hinged armrest cubby, optional VIP wing console + 512px song tablet

export const meta = {
    id: 'karaoke_sofa_booth',
    name: 'Karaoke Sofa Booth',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'openable_drawer', 'hinged_console', 'surface_placement', 'neon_ambient'],
    sceneTags: ['karaoke', 'sofa', 'booth', 'lounge', 'ktv', 'seating', 'music_stage', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'velvet_neon', options: ['velvet_neon', 'champagne_vip', 'cyber_midnight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.60, max: 2.40, step: 0.20 },
        hasWingTableAndMics: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Velvet Neon VIP Booth', values: { colorway: 'velvet_neon', accentColor: '', widthSpan: 2.00, hasWingTableAndMics: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Champagne Booth', values: { colorway: 'champagne_vip', accentColor: '', widthSpan: 1.60, hasWingTableAndMics: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cyber KTV Lounge', values: { colorway: 'cyber_midnight', accentColor: '#00E5FF', widthSpan: 2.40, hasWingTableAndMics: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Karaoke Glow', values: { colorway: 'velvet_neon', accentColor: '#FF3B6B', widthSpan: 2.00, hasWingTableAndMics: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Lounge Bench', values: { colorway: 'champagne_vip', accentColor: '#FF9E2C', widthSpan: 2.20, hasWingTableAndMics: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['karaoke_cocktail_table', 'ktv_wireless_mic_stand', 'karaoke_song_kiosk', 'vip_lounge_speaker_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['velvet_neon', 'champagne_vip', 'cyber_midnight'], 'velvet_neon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.40, 2.00);
    const hasWingTableAndMics = options.hasWingTableAndMics !== undefined ? Boolean(options.hasWingTableAndMics) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasWingTableAndMics, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        velvet_neon: {
            upholstery: '#6E2346', leather: '#2D2434', wood: '#5A3A28',
            metal: '#D4A24C', darkMetal: '#2E333E', pillow: '#C93B4B', glow: '#FF3B6B'
        },
        champagne_vip: {
            upholstery: '#B88D5E', leather: '#4B372B', wood: '#7A4F2B',
            metal: '#E2BE74', darkMetal: '#383432', pillow: '#FFF6E5', glow: '#FF9E2C'
        },
        cyber_midnight: {
            upholstery: '#263859', leather: '#1B2230', wood: '#343B48',
            metal: '#B8C4D0', darkMetal: '#202630', pillow: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.velvet_neon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boothW = widthSpan * S;
    const boothD = 0.92 * S;
    const footH = 0.09 * S;
    const plinthH = 0.21 * S;
    const seatThick = 0.15 * S;
    const seatTopY = footH + plinthH + seatThick; // 0.45 * S
    const armW = 0.22 * S;
    const innerW = boothW - armW * 2;
    const backWallThick = 0.10 * S;
    const boothH = 1.24 * S;
    const armH = 0.66 * S;
    const drawerW = Math.min(0.66 * S, innerW * 0.48);
    const drawerH = 0.135 * S;
    const drawerD = 0.48 * S;
    const drawerStroke = 0.30 * S;
    const cubbyW = armW - 0.04 * S;
    const cubbyD = 0.34 * S;
    const cubbyH = 0.13 * S;
    const lidThick = 0.036 * S;
    const wingTableW = 0.36 * S;
    const wingTableD = 0.46 * S;
    const wingTableTopY = 0.68 * S;
    const wingTableX = -boothW * 0.5 - wingTableW * 0.34;
    const wingTableZ = 0.26 * S;

    const L = strictLayout({
        S, boothW, boothD, footH, plinthH, seatThick, seatTopY,
        armW, innerW, backWallThick, boothH, armH,
        drawerW, drawerH, drawerD, drawerStroke,
        cubbyW, cubbyD, cubbyH, lidThick,
        wingTableW, wingTableD, wingTableTopY, wingTableX, wingTableZ,
        cupX: wingTableX - 0.05 * S,
        cupZ: wingTableZ + 0.09 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matUpholstery = makeMat('mat_booth_upholstery', 'cloth_accent', {
        color: pal.upholstery, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_booth_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matPillow = makeMat('mat_booth_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.64, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_booth_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_booth_dark_metal', 'primary_surface', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false
    });
    const matNeon = makeMat('mat_booth_neon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matKtvScreen = makeCanvasDecal('mat_ktv_screen', (ctx, w, h) => {
        ctx.fillStyle = '#121626';
        ctx.fillRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, '#FF3B6B');
        grad.addColorStop(1, '#00E5FF');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, 54);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('VIP KTV · SONG SELECT', 18, 36, w - 36);
        ctx.fillStyle = '#1E2540';
        ctx.fillRect(18, 72, w - 36, 62);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('NOW PLAYING: NEON MIDNIGHT', 30, 102, w - 60);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = '15px sans-serif';
        ctx.fillText('QUEUE: 04 TRACKS  |  KEY: +2  |  ECHO: PRO', 30, 124, w - 60);
        const barColors = ['#FF3B6B', '#FF9E2C', '#00E5FF', '#B36BFF'];
        for (let i = 0; i < 16; i++) {
            const bh = 28 + ((i * 37) % 68);
            ctx.fillStyle = barColors[i % barColors.length];
            ctx.fillRect(22 + i * 29, 250 - bh, 20, bh);
        }
        ctx.fillStyle = '#2A3356';
        ctx.fillRect(18, 266, w - 36, 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('  PLAY    NEXT    MIC VOL    LIGHTS  ', 28, 290, w - 56);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    const matPlaque = makeCanvasDecal('mat_booth_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1C202A';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFE4A8';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('VIP · 08', w * 0.5, h * 0.64, w - 40);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.26, metalness: 0.35,
        emissive: '#FFD27D', emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: '#FFD27D', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFD27D', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.velvet_neon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_upholstery) matByName.mat_booth_upholstery.color.set(p.upholstery);
        if (matByName.mat_booth_leather) matByName.mat_booth_leather.color.set(p.leather);
        if (matByName.mat_booth_pillow) matByName.mat_booth_pillow.color.set(p.pillow);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_metal) matByName.mat_booth_metal.color.set(p.metal);
        if (matByName.mat_booth_dark_metal) matByName.mat_booth_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_booth_neon) {
            matByName.mat_booth_neon.color.set(g);
            setDayEmissive(matByName.mat_booth_neon, g, 0.25);
            setNightEmissive(matByName.mat_booth_neon, g, 1.55);
        }
    });

    const baseGroup = makeGroup('booth_base_group');
    const backGroup = makeGroup('booth_back_group');
    animGroup.add(baseGroup, backGroup);

    // 1. Turned Brass Feet + Continuous Plinth Base (zero orphaned legs)
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.015 * S],
        [0.032 * S, L.footH * 0.65], [0.042 * S, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]
    ], 12);
    const footXs = [-L.boothW * 0.5 + 0.14 * S, 0, L.boothW * 0.5 - 0.14 * S];
    const footZs = [-L.boothD * 0.5 + 0.14 * S, L.boothD * 0.5 - 0.14 * S];
    for (const [xi, fx] of footXs.entries()) {
        for (const [zi, fz] of footZs.entries()) {
            const foot = makeMesh(`booth_foot_${xi}_${zi}`, footGeo, matMetal);
            foot.position.set(fx, 0, fz);
            baseGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthMidY = L.footH + L.plinthH * 0.5;
    const plinthCore = markNamedPart(makeMesh(
        'booth_plinth_core',
        makeRoundedBox(L.boothW - 0.04 * S, L.plinthH, L.boothD - 0.06 * S, 0.022 * S, 2, 2.4),
        matLeather
    ));
    plinthCore.position.set(0, plinthMidY, -0.01 * S);
    baseGroup.add(plinthCore);

    // Recessed front plinth fascia framing the drawer bay
    const plinthFrontZ = (L.boothD - 0.06 * S) * 0.5 - 0.01 * S;
    const drawerBayFrame = markNamedPart(makeMesh(
        'booth_drawer_bay_frame',
        makeRecessedPanel(L.drawerW + 0.07 * S, L.drawerH + 0.045 * S, 0.045 * S, 0.024 * S, 0.030 * S, 0.006 * S, { face: '+z' }),
        matWood
    ));
    drawerBayFrame.position.set(0, plinthMidY, plinthFrontZ + 0.006 * S);
    baseGroup.add(drawerBayFrame);

    // Subtle localized front toe-kick neon underglow bar + metal guard
    const underglowRail = makeMesh(
        'booth_underglow_rail',
        makeRoundedBox(L.boothW - 0.22 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5),
        matDarkMetal
    );
    underglowRail.position.set(0, L.footH + 0.008 * S, plinthFrontZ - 0.03 * S);
    const underglowStrip = markNamedPart(makeMesh(
        'booth_underglow_neon',
        makeRoundedBox(L.boothW - 0.28 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matNeon, false
    ));
    underglowStrip.position.set(0, L.footH - 0.002 * S, plinthFrontZ - 0.028 * S);
    baseGroup.add(underglowRail, underglowStrip);

    // 2. Sliding Under-Seat Mic & Accessory Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [0, plinthMidY, plinthFrontZ + 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'booth_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'booth_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh(
        'booth_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
        matMetal
    );
    drawerPull.position.set(0, 0, 0.028 * S);
    // Interior spare mic windscreen + mini remote prop inside drawer cavity
    const spareFoam = makeMesh('drawer_spare_windscreen', new THREE.SphereGeometry(0.032 * S, 10, 8), matPillow);
    spareFoam.position.set(-L.drawerW * 0.24, -0.012 * S, -L.drawerD * 0.44);
    const spareRemote = makeMesh('drawer_ktv_remote', makeRoundedBox(0.055 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.4), matDarkMetal);
    spareRemote.position.set(L.drawerW * 0.18, -0.024 * S, -L.drawerD * 0.42);
    spareRemote.rotation.y = 0.18;
    drawerOff.add(drawerBox, drawerFront, drawerPull, spareFoam, spareRemote);

    // 3. Channel-Tufted Plush Seat Cushions (seatTopY = 0.45 * S)
    const seatCount = widthSpan >= 2.15 ? 4 : 3;
    const seatGap = 0.010 * S;
    const singleSeatW = (L.innerW - seatGap * (seatCount - 1)) / seatCount;
    const seatD = L.boothD - L.backWallThick - 0.10 * S;
    const seatCenterZ = 0.06 * S;
    const seatCenterY = L.footH + L.plinthH + L.seatThick * 0.5;
    for (let i = 0; i < seatCount; i++) {
        const sx = -L.innerW * 0.5 + singleSeatW * 0.5 + i * (singleSeatW + seatGap);
        const cushion = markNamedPart(makeMesh(
            `booth_seat_cushion_${i}`,
            makeRoundedBox(singleSeatW, L.seatThick + 0.012 * S, seatD, 0.062 * S, 3, 2.2),
            matUpholstery
        ));
        cushion.position.set(sx, seatCenterY - 0.004 * S, seatCenterZ);
        baseGroup.add(cushion);

        // Front piping accent strip along upper edge
        const piping = makeMesh(
            `booth_seat_piping_${i}`,
            makeRoundedBox(singleSeatW - 0.04 * S, 0.014 * S, 0.016 * S, 0.006 * S, 1, 2.4),
            matMetal
        );
        piping.position.set(sx, L.seatTopY - 0.022 * S, seatCenterZ + seatD * 0.5 - 0.016 * S);
        baseGroup.add(piping);
    }

    // 4. Sculpted Wrap-Around High Acoustic Shell + Detailed Rear Service Panel
    const backZ = -L.boothD * 0.5 + L.backWallThick * 0.5;
    const backWallH = L.boothH - L.footH;
    const backWallMidY = L.footH + backWallH * 0.5;
    const backShell = markNamedPart(makeMesh(
        'booth_acoustic_back_shell',
        makeRoundedBox(L.boothW, backWallH, L.backWallThick, 0.028 * S, 2, 2.45),
        matWood
    ));
    backShell.position.set(0, backWallMidY, backZ);
    backGroup.add(backShell);

    // Top-down sculpted crown cap + subtle accent trim band
    const crownCap = markNamedPart(makeMesh(
        'booth_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.028 * S, 0.044 * S, L.backWallThick + 0.036 * S, 0.016 * S, 2, 2.5)),
        matMetal
    ));
    crownCap.position.set(0, L.boothH + 0.010 * S, backZ + 0.006 * S);
    backGroup.add(crownCap);

    // Back 3/4 acoustic recessed panel, diffuser slats, rear audio-amp service plate & VIP plaque
    const rearFaceZ = backZ - L.backWallThick * 0.5;
    const rearRecess = markNamedPart(makeMesh(
        'booth_rear_acoustic_bay',
        makeRecessedPanel(L.boothW - 0.24 * S, backWallH * 0.58, 0.034 * S, 0.035 * S, 0.018 * S, 0.006 * S, { face: '-z' }),
        matLeather
    ));
    rearRecess.position.set(0, backWallMidY + 0.08 * S, rearFaceZ - 0.008 * S);
    backGroup.add(rearRecess);

    const slatCount = 7;
    const slatSpan = L.boothW - 0.42 * S;
    for (let i = 0; i < slatCount; i++) {
        const slx = -slatSpan * 0.5 + (slatSpan / (slatCount - 1)) * i;
        const slat = makeMesh(
            `booth_rear_slat_${i}`,
            makeRoundedBox(0.028 * S, backWallH * 0.48, 0.018 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        slat.position.set(slx, backWallMidY + 0.08 * S, rearFaceZ - 0.014 * S);
        backGroup.add(slat);
    }

    const ampPlate = markNamedPart(makeMesh(
        'booth_rear_amp_plate',
        makeRecessedPanel(0.46 * S, 0.18 * S, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S, { face: '-z' }),
        matDarkMetal
    ));
    ampPlate.position.set(0, L.footH + 0.16 * S, rearFaceZ - 0.008 * S);
    backGroup.add(ampPlate);

    const plaqueFrame = makeMesh(
        'booth_vip_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
        matMetal
    );
    mountOnBounds(plaqueFrame, backShell, '-z', -0.006 * S, [L.boothW * 0.32, backWallH * 0.36, 0], backGroup);
    mountSurfaceDecal('booth_vip_plaque_decal', plaqueFrame, matPlaque, [0.21 * S, 0.10 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    // 5. Channel-Tufted Ergonomic Backrest Cushions + Headrest Bolster + Throw Pillows
    const backCushCount = widthSpan >= 2.15 ? 5 : 4;
    const backCushW = (L.innerW - 0.012 * S * (backCushCount - 1)) / backCushCount;
    const backCushH = 0.56 * S;
    const backCushY = L.seatTopY + backCushH * 0.48;
    const backCushZ = backZ + L.backWallThick * 0.5 + 0.085 * S;
    for (let i = 0; i < backCushCount; i++) {
        const bx = -L.innerW * 0.5 + backCushW * 0.5 + i * (backCushW + 0.012 * S);
        const bCush = markNamedPart(makeMesh(
            `booth_back_cushion_${i}`,
            makeRoundedBox(backCushW, backCushH, 0.15 * S, 0.055 * S, 3, 2.2),
            matUpholstery
        ));
        bCush.position.set(bx, backCushY, backCushZ);
        bCush.rotation.x = -0.10;
        backGroup.add(bCush);
    }

    const bolsterGeo = makeLatheProfile([
        [0, -L.innerW * 0.48], [0.068 * S, -L.innerW * 0.46],
        [0.082 * S, -L.innerW * 0.38], [0.082 * S, L.innerW * 0.38],
        [0.068 * S, L.innerW * 0.46], [0, L.innerW * 0.48]
    ], 14);
    const headrestBolster = markNamedPart(makeMesh('booth_headrest_bolster', bolsterGeo, matLeather));
    headrestBolster.rotation.z = Math.PI * 0.5;
    headrestBolster.position.set(0, L.boothH - 0.13 * S, backCushZ - 0.01 * S);
    backGroup.add(headrestBolster);
    bolsterGeo.dispose();

    // Two cozy corner throw pillows with micro-tilts
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pillow = makeMesh(
            `booth_throw_pillow_${tag}`,
            makeRoundedBox(0.28 * S, 0.26 * S, 0.10 * S, 0.048 * S, 3, 2.15),
            matPillow
        );
        pillow.position.set(sgn * (L.innerW * 0.5 - 0.18 * S), L.seatTopY + 0.12 * S, backCushZ + 0.12 * S);
        pillow.rotation.set(-0.22, -sgn * 0.36, sgn * (0.14 + (rand() - 0.5) * 0.06));
        baseGroup.add(pillow);
    }

    // 6. Sculpted Acoustic Side Wings + Left Hinged Armrest Cubby (`console_lid_pivot`)
    const sideWingH = L.boothH - L.footH - 0.08 * S;
    const sideWingD = L.boothD * 0.56;
    const sideWingZ = backZ + sideWingD * 0.5 - L.backWallThick * 0.4;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideX = sgn * (L.boothW * 0.5 - L.armW * 0.5);
        // Tall rear privacy cheek wing
        const cheekWing = markNamedPart(makeMesh(
            `booth_side_wing_${tag}`,
            makeRoundedBox(L.armW * 0.48, sideWingH, sideWingD, 0.024 * S, 2, 2.4),
            matWood
        ));
        cheekWing.position.set(sgn * (L.boothW * 0.5 - L.armW * 0.24), L.footH + sideWingH * 0.5, sideWingZ);
        backGroup.add(cheekWing);

        // Acoustic trim bar on outer wing face
        const wingTrim = makeMesh(
            `booth_wing_trim_${tag}`,
            makeRoundedBox(0.018 * S, sideWingH * 0.65, 0.045 * S, 0.006 * S, 1, 2.5),
            matMetal
        );
        wingTrim.position.set(sgn * (L.boothW * 0.5 + 0.004 * S), L.footH + sideWingH * 0.52, sideWingZ + 0.04 * S);
        backGroup.add(wingTrim);

        // Lower padded armrest block
        const armBodyH = L.armH - L.footH - L.plinthH;
        const armBodyY = L.footH + L.plinthH + armBodyH * 0.5;
        if (sgn > 0) {
            // Left (+X) armrest houses a real upward-opening recessed storage cubby
            const armLowerH = armBodyH - L.cubbyH;
            const armLower = makeMesh(
                'booth_arm_l_lower',
                makeRoundedBox(L.armW, armLowerH + 0.015 * S, L.boothD - 0.14 * S, 0.022 * S, 2, 2.4),
                matLeather
            );
            armLower.position.set(sideX, L.footH + L.plinthH + armLowerH * 0.5, 0.03 * S);
            const armCubby = markNamedPart(makeMesh(
                'booth_arm_l_cubby',
                makeRecessedPanel(L.cubbyW, L.cubbyH, L.cubbyD, 0.020 * S, L.cubbyH * 0.78, 0.006 * S, { upAxis: '+y' }),
                matWood
            ));
            const cubbyCenterZ = 0.18 * S;
            const cubbyTopY = L.armH - L.lidThick;
            armCubby.position.set(sideX, cubbyTopY - L.cubbyH * 0.5, cubbyCenterZ);
            baseGroup.add(armLower, armCubby);

            // Hinged armrest lid opening upward (-X) around its rear edge, clear of cheek wing
            const lidHingeZ = cubbyCenterZ - L.cubbyD * 0.5;
            const lidPivot = markNamedPart(mountPivotAtLocal('console_lid_pivot', animGroup, [sideX, cubbyTopY, lidHingeZ], {
                role: 'hinged_lid', kind: 'rigid_pivot', axes: ['x'],
                limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
            }));
            const lidOff = makeOffsetGroup(lidPivot, 'console_lid_offset', {
                rot: [-openAmount * (75 * Math.PI / 180), 0, 0]
            });
            const lidTop = markNamedPart(makeMesh(
                'booth_console_lid_top',
                makeRoundedBox(L.cubbyW + 0.016 * S, L.lidThick, L.cubbyD + 0.016 * S, 0.014 * S, 2, 2.3),
                matLeather
            ));
            lidTop.position.set(0, L.lidThick * 0.5, L.cubbyD * 0.5);
            const lidClasp = makeMesh(
                'booth_console_lid_clasp',
                bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5)),
                matMetal
            );
            lidClasp.position.set(0, L.lidThick * 0.5, L.cubbyD + 0.012 * S);
            lidOff.add(lidTop, lidClasp);

            addSocket('top_stack', lidOff, [0, L.lidThick, L.cubbyD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        } else {
            // Right (-X) solid plush armrest bolster
            const armRight = markNamedPart(makeMesh(
                'booth_arm_r_body',
                makeRoundedBox(L.armW, armBodyH, L.boothD - 0.14 * S, 0.032 * S, 2, 2.3),
                matLeather
            ));
            armRight.position.set(sideX, armBodyY, 0.03 * S);
            const armCapR = makeMesh(
                'booth_arm_r_cap',
                makeRoundedBox(L.armW - 0.02 * S, 0.045 * S, L.boothD - 0.20 * S, 0.020 * S, 2, 2.25),
                matUpholstery
            );
            armCapR.position.set(sideX, L.armH - 0.012 * S, 0.05 * S);
            baseGroup.add(armRight, armCapR);
        }
    }

    // 7. Structure Knob: VIP Karaoke Wing Console, Dual Wireless Mics & 512px Song Tablet
    const wingGroup = makeGroup('booth_wing_console_group');
    if (hasWingTableAndMics) {
        animGroup.add(wingGroup);
        const rightArmEdgeX = -L.boothW * 0.5 + 0.04 * S;
        // Heavy cantilevered brushed-metal support struts embedded into plinth & right armrest
        makeStrutBetween('wing_strut_lower', [rightArmEdgeX, L.footH + L.plinthH * 0.6, L.wingTableZ - 0.06 * S], [L.wingTableX + 0.03 * S, L.wingTableTopY - 0.03 * S, L.wingTableZ - 0.04 * S], 0.022 * S, matMetal, { parent: wingGroup, embed: 0.025 * S });
        makeStrutBetween('wing_strut_upper', [rightArmEdgeX, L.armH - 0.06 * S, L.wingTableZ + 0.04 * S], [L.wingTableX + 0.04 * S, L.wingTableTopY - 0.025 * S, L.wingTableZ + 0.04 * S], 0.018 * S, matDarkMetal, { parent: wingGroup, embed: 0.022 * S });

        const wingTable = markNamedPart(makeMesh(
            'booth_wing_tabletop',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wingTableW, 0.042 * S, L.wingTableD, 0.016 * S, 2, 2.45)),
            matWood
        ));
        wingTable.position.set(L.wingTableX, L.wingTableTopY - 0.021 * S, L.wingTableZ);
        wingGroup.add(wingTable);

        // Two backlit drink cup holders on wing table
        const cupGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.050 * S, 0.020 * S],
            [0.040 * S, 0.020 * S], [0.038 * S, 0.008 * S], [0, 0.008 * S]
        ], 14);
        const cupRingGeo = makeLatheProfile([
            [0.042 * S, 0], [0.052 * S, 0], [0.052 * S, 0.008 * S], [0.042 * S, 0.008 * S]
        ], 14);
        for (const [ci, czOff] of [0.09 * S, -0.05 * S].entries()) {
            const cup = makeMesh(`wing_cup_holder_${ci}`, cupGeo, matDarkMetal);
            cup.position.set(L.cupX, L.wingTableTopY - 0.004 * S, L.wingTableZ + czOff);
            const cupGlow = makeMesh(`wing_cup_glow_${ci}`, cupRingGeo, matNeon, false);
            cupGlow.position.set(L.cupX, L.wingTableTopY + 0.012 * S, L.wingTableZ + czOff);
            wingGroup.add(cup, cupGlow);
        }
        cupGeo.dispose();
        cupRingGeo.dispose();

        // Dual wireless KTV microphones in a sculpted holster cradle
        const cradle = makeMesh(
            'wing_mic_cradle',
            makeRoundedBox(0.11 * S, 0.055 * S, 0.16 * S, 0.012 * S, 2, 2.4),
            matDarkMetal
        );
        cradle.position.set(L.wingTableX + 0.09 * S, L.wingTableTopY + 0.022 * S, L.wingTableZ + 0.02 * S);
        wingGroup.add(cradle);

        const micBodyGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.016 * S, 0.03 * S],
            [0.020 * S, 0.15 * S], [0.022 * S, 0.17 * S], [0, 0.17 * S]
        ], 10);
        const micGrilleGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.006 * S], [0.029 * S, 0.028 * S],
            [0.026 * S, 0.052 * S], [0.014 * S, 0.064 * S], [0, 0.066 * S]
        ], 12);
        for (const [mi, mzOff] of [-0.038 * S, 0.042 * S].entries()) {
            const micGroup = makeGroup(`ktv_wireless_mic_${mi}`);
            const body = makeMesh(`ktv_mic_body_${mi}`, micBodyGeo, matDarkMetal);
            const ring = makeMesh(`ktv_mic_ring_${mi}`, makeRoundedBox(0.044 * S, 0.012 * S, 0.044 * S, 0.005 * S, 1, 2.4), matNeon, false);
            ring.position.set(0, 0.162 * S, 0);
            const grille = makeMesh(`ktv_mic_grille_${mi}`, micGrilleGeo, matMetal);
            grille.position.set(0, 0.168 * S, 0);
            micGroup.add(body, ring, grille);
            micGroup.position.set(L.wingTableX + 0.09 * S, L.wingTableTopY + 0.025 * S, L.wingTableZ + 0.02 * S + mzOff);
            micGroup.rotation.set(0.18, 0, -0.14);
            wingGroup.add(micGroup);
        }
        micBodyGeo.dispose();
        micGrilleGeo.dispose();

        // Articulated Song-Selector Touchscreen Tablet on brushed stalk
        const tabletX = L.wingTableX + 0.02 * S;
        const tabletZ = L.wingTableZ - 0.16 * S;
        const tabletY = L.wingTableTopY + 0.21 * S;
        makeStrutBetween('wing_tablet_stalk', [tabletX, L.wingTableTopY - 0.005 * S, tabletZ], [tabletX, tabletY - 0.04 * S, tabletZ - 0.02 * S], 0.014 * S, matMetal, { parent: wingGroup, embed: 0.015 * S });

        const tabletHousing = markNamedPart(makeMesh(
            'wing_song_tablet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.19 * S, 0.026 * S, 0.012 * S, 2, 2.5)),
            matDarkMetal
        ));
        tabletHousing.position.set(tabletX, tabletY, tabletZ);
        tabletHousing.rotation.set(-0.34, 0.28, 0);
        wingGroup.add(tabletHousing);

        mountSurfaceDecal('wing_tablet_screen_decal', tabletHousing, matKtvScreen, [0.245 * S, 0.155 * S], {
            face: '+z', surfaceOffset: 0.0045
        });
        const screenGlass = makeMesh(
            'wing_tablet_glass',
            makeRoundedBox(0.252 * S, 0.162 * S, 0.006 * S, 0.002 * S, 1, 2.6),
            matGlass, false
        );
        screenGlass.position.set(0, 0, 0.016 * S);
        tabletHousing.add(screenGlass);

        addSocket('tabletop_center', animGroup, [L.wingTableX, L.wingTableTopY, L.wingTableZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        addSocket('cup_slot', animGroup, [L.cupX, L.wingTableTopY, L.cupZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // 8. Standard Ergonomic Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [L.innerW * 0.30, L.seatTopY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [-L.innerW * 0.30, L.seatTopY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_booth_seat_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_booth_acoustic_back', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasWingTableAndMics) {
        addAutoCollider(wingGroup, { name: 'col_booth_wing_console', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}