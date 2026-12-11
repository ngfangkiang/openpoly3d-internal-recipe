// Asset: karaoke_booth_sofa | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Ergonomic KTV lounge booth sofa with channel-tufted backrest, under-seat mic drawer & hinged armrest caddy
// Rig: hinge_mechanism (drawer_mic_pivot prismatic_slide + lid_pivot rigid_pivot)

export const meta = {
    id: 'karaoke_booth_sofa',
    name: 'Karaoke Booth Sofa',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'openable_drawer', 'openable_caddy', 'surface_placement'],
    sceneTags: ['sofa', 'karaoke', 'ktv', 'booth', 'lounge', 'seating', 'music_stage', 'neon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'velvet_crimson', options: ['velvet_crimson', 'cyber_violet', 'champagne_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.95, min: 1.60, max: 2.30, step: 0.15 },
        hasNeonCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'VIP Crimson Booth', values: { colorway: 'velvet_crimson', accentColor: '', widthSpan: 1.95, hasNeonCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Duet Booth', values: { colorway: 'champagne_gold', accentColor: '', widthSpan: 1.60, hasNeonCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Party Suite', values: { colorway: 'cyber_violet', accentColor: '#00E5FF', widthSpan: 2.30, hasNeonCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Neon Lounge', values: { colorway: 'cyber_violet', accentColor: '#FF3B6B', widthSpan: 2.10, hasNeonCanopy: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Lounge Sofa', values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', widthSpan: 1.80, hasNeonCanopy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['karaoke_neon_table', 'wireless_karaoke_mic_stand', 'ktv_touchscreen_kiosk', 'acoustic_wall_panel_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['velvet_crimson', 'cyber_violet', 'champagne_gold'], 'velvet_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.30, 1.95);
    const hasNeonCanopy = options.hasNeonCanopy !== undefined ? Boolean(options.hasNeonCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasNeonCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        velvet_crimson: { leather: '#8C2234', velvet: '#C93B4B', wood: '#3A2820', metal: '#D4A24C', trim: '#23262E', glow: '#FF3B6B', uiAccent: '#FF9E2C' },
        cyber_violet: { leather: '#3B285C', velvet: '#6B3FA0', wood: '#232732', metal: '#B8C4D0', trim: '#191C24', glow: '#00E5FF', uiAccent: '#FF3B6B' },
        champagne_gold: { leather: '#B89668', velvet: '#D9C2A3', wood: '#5A3A22', metal: '#D4A24C', trim: '#2E333B', glow: '#FF9E2C', uiAccent: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.velvet_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const sofaW = widthSpan * S;
    const armW = 0.24 * S;
    const innerW = sofaW - armW * 2;
    const sofaD = 0.88 * S;
    const legH = 0.09 * S;
    const plinthH = 0.21 * S;
    const seatThick = 0.15 * S;
    const seatH = legH + plinthH + seatThick;
    const backD = 0.22 * S;
    const backH = 0.58 * S;
    const totalH = seatH + backH;
    const seatD = sofaD - backD;
    const backCenterZ = -sofaD * 0.5 + backD * 0.5;
    const backFrontZ = backCenterZ + backD * 0.5;
    const seatCenterZ = backFrontZ + seatD * 0.5 - 0.01 * S;
    const armTopY = seatH + 0.22 * S;
    const armH = armTopY - legH;
    const armD = sofaD - 0.06 * S;
    const armCenterZ = 0.03 * S;
    const drawerW = clamp(innerW * 0.44, 0.46 * S, 0.68 * S, 0.56 * S);
    const drawerH = plinthH - 0.045 * S;
    const drawerD = seatD * 0.82;
    const drawerStroke = 0.34 * S;
    const caddyW = armW - 0.055 * S;
    const caddyD = 0.26 * S;
    const caddyH = 0.095 * S;
    const caddyLidThick = 0.024 * S;
    const caddyCenterZ = backFrontZ + 0.05 * S + caddyD * 0.5;
    const caddyHingeZ = caddyCenterZ - caddyD * 0.5;
    const cupZ = sofaD * 0.5 - 0.14 * S;
    const cushionCount = widthSpan >= 2.05 ? 3 : 2;
    const tuftCount = Math.max(4, Math.round(widthSpan / 0.30));

    const L = strictLayout({
        S, sofaW, armW, innerW, sofaD, legH, plinthH, seatThick, seatH,
        backD, backH, totalH, seatD, backCenterZ, backFrontZ, seatCenterZ,
        armTopY, armH, armD, armCenterZ,
        drawerW, drawerH, drawerD, drawerStroke,
        drawerY: legH + plinthH * 0.48,
        drawerRestZ: sofaD * 0.5 - 0.025 * S,
        caddyW, caddyD, caddyH, caddyLidThick, caddyCenterZ, caddyHingeZ,
        caddyX: -(sofaW * 0.5 - armW * 0.5),
        ctrlX: sofaW * 0.5 - armW * 0.5,
        cupZ, cushionCount, tuftCount,
        rLegTop: 0.034 * S, rLegBot: 0.022 * S, rCupOuter: 0.048 * S, rCupInner: 0.038 * S,
        rNeon: 0.011 * S, rStud: 0.008 * S,
        hasNeonCanopy: hasNeonCanopy ? 1 : 0
    });

    const matLeather = makeMat('mat_sofa_upholstery', 'primary_surface', {
        color: pal.leather, roughness: 0.54, metalness: 0.04,
        microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_sofa_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_sofa_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matMetal = makeMat('mat_sofa_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_sofa_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.14, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_sofa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCtrlDecal = makeCanvasDecal('mat_sofa_ctrl_ui', (ctx, w, h) => {
        ctx.fillStyle = '#12151E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#E8F0FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('KTV BOOTH CTRL', w * 0.5, 68, w - 56);

        const bars = [0.65, 0.82, 0.45, 0.90, 0.58, 0.76, 0.40];
        for (let i = 0; i < bars.length; i++) {
            const bx = 46 + i * 62;
            const bh = bars[i] * 110;
            ctx.fillStyle = i % 2 === 0 ? glowHex : pal.uiAccent;
            ctx.fillRect(bx, 206 - bh, 40, bh);
        }

        const labels = ['MIC +', 'ECHO', 'LIGHT', 'NEXT'];
        for (let i = 0; i < 4; i++) {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const rx = 38 + col * 224;
            const ry = 240 + row * 118;
            ctx.fillStyle = '#1F2536';
            ctx.fillRect(rx, ry, 208, 96);
            ctx.strokeStyle = i === 0 ? glowHex : '#506080';
            ctx.lineWidth = 4;
            ctx.strokeRect(rx, ry, 208, 96);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 30px sans-serif';
            ctx.fillText(labels[i], rx + 104, ry + 58, 184);
        }
    }, {
        width: 512, height: 512, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.40,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.40,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matSpecDecal = makeCanvasDecal('mat_sofa_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1E222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA6B8';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('KTV-PRO ACOUSTIC', 20, 44, w - 40);
        ctx.fillStyle = '#C4CDD8';
        ctx.font = '16px monospace';
        ctx.fillText('24V LED · AUDIO BUS', 20, 76, w - 40);
        ctx.fillText('MODEL: OP3D-KTV-01', 20, 102, w - 40);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.velvet_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sofa_upholstery) matByName.mat_sofa_upholstery.color.set(p.leather);
        if (matByName.mat_sofa_velvet) matByName.mat_sofa_velvet.color.set(p.velvet);
        if (matByName.mat_sofa_wood) matByName.mat_sofa_wood.color.set(p.wood);
        if (matByName.mat_sofa_metal) matByName.mat_sofa_metal.color.set(p.metal);
        if (matByName.mat_sofa_trim) matByName.mat_sofa_trim.color.set(p.trim);
        if (matByName.mat_sofa_glow) {
            matByName.mat_sofa_glow.color.set(g);
            setDayEmissive(matByName.mat_sofa_glow, g, 0.32);
            setNightEmissive(matByName.mat_sofa_glow, g, 1.55);
        }
    });

    const seatColliderTargets = [];
    const backColliderTargets = [];

    // 1. Plinth base split around central drawer bay + continuous rear & top rails
    const sidePedestalW = (L.innerW - L.drawerW - 0.02 * S) * 0.5;
    const plinthY = L.legH + L.plinthH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ped = markNamedPart(makeMesh(
            `sofa_plinth_pedestal_${tag}`,
            makeRoundedBox(sidePedestalW + L.armW * 0.85, L.plinthH, L.sofaD - 0.04 * S, 0.016 * S, 2, 2.4),
            matWood
        ));
        ped.position.set(sgn * (L.drawerW * 0.5 + 0.01 * S + (sidePedestalW + L.armW * 0.85) * 0.5), plinthY, 0);
        animGroup.add(ped);
        seatColliderTargets.push(ped);
    }

    const plinthDeck = markNamedPart(makeMesh(
        'sofa_plinth_deck',
        makeRoundedBox(L.sofaW - 0.04 * S, 0.032 * S, L.sofaD - 0.04 * S, 0.010 * S, 2, 2.5),
        matWood
    ));
    plinthDeck.position.set(0, L.legH + L.plinthH - 0.010 * S, 0);
    animGroup.add(plinthDeck);
    seatColliderTargets.push(plinthDeck);

    const plinthRearRail = makeMesh(
        'sofa_plinth_rear_rail',
        makeRoundedBox(L.drawerW + 0.06 * S, L.plinthH - 0.02 * S, 0.08 * S, 0.010 * S, 1, 2.5),
        matWood
    );
    plinthRearRail.position.set(0, plinthY, -L.sofaD * 0.5 + 0.07 * S);
    animGroup.add(plinthRearRail);

    // Recessed under-plinth neon accent strip (localized <= 10% accent)
    const underglowHousing = makeMesh(
        'sofa_underglow_housing',
        makeRoundedBox(L.sofaW - 0.16 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5),
        matTrim
    );
    underglowHousing.position.set(0, L.legH + 0.012 * S, L.sofaD * 0.5 - 0.055 * S);
    const underglowBar = markNamedPart(makeMesh(
        'sofa_underglow_strip',
        makeRoundedBox(L.sofaW - 0.22 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6),
        matGlow,
        false
    ));
    underglowBar.position.set(0, L.legH + 0.005 * S, L.sofaD * 0.5 - 0.048 * S);
    animGroup.add(underglowHousing, underglowBar);

    // 4 turned legs with metallic ferrules embedded into outer plinth pedestals
    const legGeo = makeLatheProfile([[0, 0], [L.rLegBot, 0], [L.rLegTop, L.legH + 0.02 * S], [0, L.legH + 0.02 * S]], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [L.rLegBot + 0.003 * S, 0], [L.rLegBot + 0.006 * S, 0.036 * S], [0, 0.036 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.sofaW * 0.5 - 0.12 * S);
            const lz = sz * (L.sofaD * 0.5 - 0.11 * S);
            const leg = markNamedPart(makeMesh(`sofa_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`sofa_ferrule_${tag}`, ferruleGeo, matMetal);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Plush Seat Cushions
    const seatGap = 0.012 * S;
    const singleSeatW = (L.innerW - seatGap * (L.cushionCount - 1)) / L.cushionCount;
    const seatY = L.legH + L.plinthH + L.seatThick * 0.5;
    for (let i = 0; i < L.cushionCount; i++) {
        const cx = -L.innerW * 0.5 + singleSeatW * 0.5 + i * (singleSeatW + seatGap);
        const cushion = markNamedPart(makeMesh(
            `sofa_seat_cushion_${i + 1}`,
            makeRoundedBox(singleSeatW, L.seatThick, L.seatD + 0.03 * S, 0.055 * S, 3, 2.2),
            matLeather
        ));
        cushion.position.set(cx, seatY, L.seatCenterZ + 0.01 * S);
        animGroup.add(cushion);
        seatColliderTargets.push(cushion);

        const weltStrip = makeMesh(
            `sofa_seat_welt_${i + 1}`,
            makeRoundedBox(singleSeatW - 0.03 * S, 0.014 * S, 0.014 * S, 0.006 * S, 1, 2.4),
            matMetal
        );
        weltStrip.position.set(cx, L.legH + L.plinthH + 0.012 * S, L.sofaD * 0.5 - 0.018 * S);
        animGroup.add(weltStrip);
    }

    // 3. Sculpted High-Back Acoustic Shell & Channel-Tufted Bolsters
    const backShellY = L.legH + L.plinthH + (L.totalH - L.legH - L.plinthH) * 0.5;
    const backShellH = L.totalH - L.legH - L.plinthH;
    const backShell = markNamedPart(makeMesh(
        'sofa_back_shell',
        makeRoundedBox(L.sofaW - 0.02 * S, backShellH, L.backD * 0.62, 0.038 * S, 2, 2.35),
        matWood
    ));
    backShell.position.set(0, backShellY, L.backCenterZ - 0.035 * S);
    animGroup.add(backShell);
    backColliderTargets.push(backShell);

    const tuftGap = 0.008 * S;
    const singleTuftW = (L.innerW - tuftGap * (L.tuftCount - 1)) / L.tuftCount;
    const tuftH = L.backH - 0.09 * S;
    const tuftY = L.seatH + tuftH * 0.5 - 0.02 * S;
    for (let i = 0; i < L.tuftCount; i++) {
        const tx = -L.innerW * 0.5 + singleTuftW * 0.5 + i * (singleTuftW + tuftGap);
        const tuft = markNamedPart(makeMesh(
            `sofa_back_tuft_${i + 1}`,
            makeRoundedBox(singleTuftW, tuftH, 0.115 * S, 0.044 * S, 2, 2.15),
            matLeather
        ));
        tuft.position.set(tx, tuftY, L.backFrontZ - 0.02 * S);
        tuft.rotation.x = -0.11;
        animGroup.add(tuft);
        backColliderTargets.push(tuft);
    }

    const headrestRoll = markNamedPart(makeMesh(
        'sofa_headrest_roll',
        makeRoundedBox(L.innerW + 0.04 * S, 0.125 * S, 0.135 * S, 0.052 * S, 3, 2.2),
        matLeather
    ));
    headrestRoll.position.set(0, L.totalH - 0.065 * S, L.backFrontZ - 0.045 * S);
    animGroup.add(headrestRoll);
    backColliderTargets.push(headrestRoll);

    // Decorative brass studs along upper headrest trim
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const studCount = Math.max(5, L.tuftCount + 1);
    for (let i = 0; i < studCount; i++) {
        const frac = studCount > 1 ? i / (studCount - 1) : 0.5;
        const sx = -L.innerW * 0.46 + frac * (L.innerW * 0.92);
        const stud = makeMesh(`sofa_crest_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(sx, L.totalH - 0.128 * S, L.backFrontZ + 0.022 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 4. Back 3/4 Acoustic Paneling, Slats & Audio/Power Junction Box
    const rearPanel = markNamedPart(makeMesh(
        'sofa_rear_acoustic_panel',
        makeRecessedPanel(L.sofaW - 0.18 * S, backShellH - 0.12 * S, 0.042 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
        matVelvet
    ));
    rearPanel.position.set(0, backShellY, -L.sofaD * 0.5 + 0.015 * S);
    animGroup.add(rearPanel);

    const slatCount = 5;
    for (let i = 0; i < slatCount; i++) {
        const frac = (i + 0.5) / slatCount - 0.5;
        const slat = makeMesh(
            `sofa_rear_slat_${i + 1}`,
            makeRoundedBox(0.045 * S, backShellH - 0.24 * S, 0.018 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        slat.position.set(frac * (L.sofaW - 0.34 * S), backShellY, -L.sofaD * 0.5 + 0.008 * S);
        animGroup.add(slat);
    }

    const rearJunction = markNamedPart(makeMesh(
        'sofa_rear_junction_box',
        makeRoundedBox(0.24 * S, 0.12 * S, 0.042 * S, 0.008 * S, 2, 2.5),
        matTrim
    ));
    rearJunction.position.set(L.sofaW * 0.24, L.legH + 0.13 * S, -L.sofaD * 0.5 - 0.006 * S);
    animGroup.add(rearJunction);
    mountSurfaceDecal('sofa_rear_spec_decal', rearJunction, matSpecDecal, [0.18 * S, 0.086 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const powerCableGeo = makeTaperedTube([
        [L.sofaW * 0.24 - 0.08 * S, L.legH + 0.10 * S, -L.sofaD * 0.5 - 0.012 * S],
        [L.sofaW * 0.24 - 0.12 * S, L.legH + 0.04 * S, -L.sofaD * 0.5 - 0.025 * S],
        [L.sofaW * 0.24 - 0.06 * S, 0.016 * S, -L.sofaD * 0.5 - 0.018 * S]
    ], 0.009 * S, 10, 6);
    const powerCable = makeMesh('sofa_rear_power_stub', powerCableGeo, matTrim);
    animGroup.add(powerCable);
    powerCableGeo.dispose();

    // 5. Left & Right Wrap-Around Armrests + Cupholders + Touch Control Panel
    const cupGeo = makeLatheProfile([
        [L.rCupInner, 0], [L.rCupOuter, 0], [L.rCupOuter, 0.014 * S],
        [L.rCupInner + 0.004 * S, 0.014 * S], [L.rCupInner, 0.006 * S]
    ], 14);
    const cupWellGeo = makeLatheProfile([
        [0, 0], [L.rCupInner, 0], [L.rCupInner, 0.008 * S], [0, 0.008 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.sofaW * 0.5 - L.armW * 0.5);
        const armBase = markNamedPart(makeMesh(
            `sofa_armrest_${tag}`,
            makeRoundedBox(L.armW, L.armH - 0.04 * S, L.armD, 0.042 * S, 2, 2.3),
            matLeather
        ));
        armBase.position.set(ax, L.legH + (L.armH - 0.04 * S) * 0.5, L.armCenterZ);
        animGroup.add(armBase);
        seatColliderTargets.push(armBase);

        const armCapFront = makeMesh(
            `sofa_arm_cap_front_${tag}`,
            makeRoundedBox(L.armW + 0.016 * S, 0.048 * S, 0.26 * S, 0.020 * S, 2, 2.35),
            matWood
        );
        armCapFront.position.set(ax, L.armTopY - 0.024 * S, L.cupZ - 0.01 * S);
        animGroup.add(armCapFront);

        const armTrimStrip = makeMesh(
            `sofa_arm_trim_${tag}`,
            makeRoundedBox(0.016 * S, 0.022 * S, L.armD - 0.14 * S, 0.006 * S, 1, 2.5),
            matMetal
        );
        armTrimStrip.position.set(ax + sgn * (L.armW * 0.5 + 0.002 * S), L.seatH + 0.08 * S, L.armCenterZ);
        animGroup.add(armTrimStrip);

        const cupRing = markNamedPart(makeMesh(`sofa_cupholder_ring_${tag}`, cupGeo, matMetal));
        cupRing.position.set(ax, L.armTopY - 0.002 * S, L.cupZ);
        const cupWell = makeMesh(`sofa_cupholder_well_${tag}`, cupWellGeo, matTrim);
        cupWell.position.set(ax, L.armTopY - 0.004 * S, L.cupZ);
        animGroup.add(cupRing, cupWell);
    }
    cupGeo.dispose();
    cupWellGeo.dispose();

    // Left Armrest Illuminated KTV Touch Control Console (+X)
    const ctrlBezel = markNamedPart(makeMesh(
        'sofa_ctrl_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.armW - 0.045 * S, 0.032 * S, 0.24 * S, 0.010 * S, 2, 2.5)),
        matTrim
    ));
    ctrlBezel.position.set(L.ctrlX, L.armTopY - 0.012 * S, L.caddyCenterZ);
    animGroup.add(ctrlBezel);
    mountSurfaceDecal('sofa_ctrl_screen_decal', ctrlBezel, matCtrlDecal, [L.armW - 0.078 * S, 0.205 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Right Armrest Recessed Caddy + Hinged Lid (`lid_pivot` on -X armrest)
    const caddyBox = markNamedPart(makeMesh(
        'sofa_arm_caddy_box',
        makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.018 * S, L.caddyH * 0.72, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    caddyBox.position.set(L.caddyX, L.armTopY - L.caddyH * 0.5 - 0.012 * S, L.caddyCenterZ);
    animGroup.add(caddyBox);

    const caddyRemote = makeMesh(
        'sofa_caddy_remote',
        makeRoundedBox(0.052 * S, 0.016 * S, 0.145 * S, 0.005 * S, 1, 2.5),
        matTrim
    );
    caddyRemote.position.set(L.caddyX, L.armTopY - L.caddyH * 0.62, L.caddyCenterZ);
    caddyRemote.rotation.y = 0.14;
    animGroup.add(caddyRemote);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.caddyX, L.armTopY - 0.008 * S, L.caddyHingeZ], {
        role: 'caddy_lid', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'caddy_lid_offset', { rot: [-openAmount * (78 * Math.PI / 180), 0, 0] });
    const lidPanel = markNamedPart(makeMesh(
        'sofa_caddy_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW + 0.018 * S, L.caddyLidThick, L.caddyD + 0.014 * S, 0.009 * S, 2, 2.4)),
        matLeather
    ));
    lidPanel.position.set(0, L.caddyLidThick * 0.5, L.caddyD * 0.5);
    const lidClasp = makeMesh(
        'sofa_caddy_clasp',
        makeRoundedBox(0.068 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matMetal
    );
    lidClasp.position.set(0, L.caddyLidThick * 0.45, L.caddyD + 0.008 * S);
    lidOff.add(lidPanel, lidClasp);

    // 6. Under-Seat Sliding Karaoke Mic & Prop Drawer (`drawer_mic_pivot`, prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_mic_pivot', animGroup, [0, L.drawerY, L.drawerRestZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_mic_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'sofa_mic_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh(
        'sofa_mic_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'sofa_mic_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
        matMetal
    );
    drawerPull.position.set(0, 0.008 * S, 0.026 * S);

    // Spare wireless karaoke mic nestled inside the drawer
    const micHandleGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.017 * S, 0.16 * S], [0, 0.16 * S]], 10);
    const micHandle = makeMesh('sofa_drawer_spare_mic_body', micHandleGeo, matTrim);
    micHandle.rotation.z = -Math.PI * 0.5;
    micHandle.rotation.y = 0.16;
    micHandle.position.set(-0.08 * S, -L.drawerH * 0.22, -L.drawerD * 0.42);
    const micHead = makeMesh('sofa_drawer_spare_mic_head', new THREE.SphereGeometry(0.024 * S, 10, 8), matMetal);
    micHead.position.set(0.095 * S, -L.drawerH * 0.22, -L.drawerD * 0.446 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull, micHandle, micHead);
    micHandleGeo.dispose();

    // 7. Asymmetric Plush Velvet Throw Pillows (Organic Micro-Tilts)
    const pillowL = markNamedPart(makeMesh(
        'sofa_throw_pillow_l',
        makeRoundedBox(0.32 * S, 0.30 * S, 0.115 * S, 0.052 * S, 3, 2.15),
        matVelvet
    ));
    pillowL.position.set(L.innerW * 0.5 - 0.18 * S, L.seatH + 0.145 * S, L.backFrontZ + 0.095 * S);
    pillowL.rotation.set(-0.26, -0.38, 0.10 + (rand() - 0.5) * 0.05);

    const pillowR = markNamedPart(makeMesh(
        'sofa_throw_pillow_r',
        makeRoundedBox(0.28 * S, 0.26 * S, 0.105 * S, 0.048 * S, 3, 2.15),
        matVelvet
    ));
    pillowR.position.set(-L.innerW * 0.5 + 0.17 * S, L.seatH + 0.13 * S, L.backFrontZ + 0.105 * S);
    pillowR.rotation.set(-0.22, 0.32, -0.14 + (rand() - 0.5) * 0.05);
    animGroup.add(pillowL, pillowR);

    // 8. Optional KTV Acoustic Header Canopy & Neon Light Bar (`hasNeonCanopy`)
    if (hasNeonCanopy) {
        const canopyY = L.totalH + 0.075 * S;
        const canopyHeader = markNamedPart(makeMesh(
            'sofa_neon_canopy_header',
            makeRoundedBox(L.sofaW - 0.06 * S, 0.085 * S, 0.19 * S, 0.022 * S, 2, 2.4),
            matWood
        ));
        canopyHeader.position.set(0, canopyY, L.backCenterZ + 0.015 * S);
        animGroup.add(canopyHeader);
        backColliderTargets.push(canopyHeader);

        const neonBar = markNamedPart(makeMesh(
            'sofa_canopy_neon_bar',
            makeRoundedBox(L.innerW - 0.04 * S, 0.022 * S, 0.024 * S, 0.008 * S, 1, 2.6),
            matGlow,
            false
        ));
        neonBar.position.set(0, canopyY - 0.018 * S, L.backCenterZ + 0.112 * S);
        animGroup.add(neonBar);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.innerW * 0.5 - 0.04 * S);
            makeStrutBetween(
                `sofa_canopy_strut_${tag}`,
                [bx, L.totalH - 0.04 * S, L.backCenterZ - 0.01 * S],
                [bx, canopyY - 0.02 * S, L.backCenterZ + 0.01 * S],
                0.018 * S,
                matMetal,
                { parent: animGroup, embed: 0.02 * S }
            );
            const cap = makeMesh(
                `sofa_neon_cap_${tag}`,
                makeRoundedBox(0.036 * S, 0.036 * S, 0.038 * S, 0.008 * S, 1, 2.5),
                matMetal
            );
            cap.position.set(sgn * (L.innerW * 0.5 - 0.015 * S), canopyY - 0.018 * S, L.backCenterZ + 0.112 * S);
            animGroup.add(cap);
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, L.seatCenterZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cup_slot', animGroup, [L.ctrlX, L.armTopY, L.cupZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, L.caddyLidThick, L.caddyD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(seatColliderTargets, { name: 'col_sofa_seat_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backColliderTargets, { name: 'col_sofa_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}