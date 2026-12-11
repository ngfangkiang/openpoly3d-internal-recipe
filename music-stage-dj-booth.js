// Asset: music_stage_dj_booth | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'music_stage_dj_booth',
    name: 'Music Stage DJ Booth',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'audio_console'],
    sceneTags: ['dj_booth', 'music_stage', 'turntable', 'mixer', 'concert', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_club', options: ['neon_club', 'retro_vinyl', 'festival_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.45, max: 2.20, step: 0.15 },
        hasTrussArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neon Club Hero Booth',
            values: { colorway: 'neon_club', accentColor: '', widthSpan: 1.80, hasTrussArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Vinyl Set',
            values: { colorway: 'retro_vinyl', accentColor: '', widthSpan: 1.45, hasTrussArch: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Festival Mainstage Rig',
            values: { colorway: 'festival_white', accentColor: '', widthSpan: 2.20, hasTrussArch: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Afterhours Live Show',
            values: { colorway: 'neon_club', accentColor: '#FF3B6B', widthSpan: 1.95, hasTrussArch: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Lounge Deck',
            values: { colorway: 'retro_vinyl', accentColor: '#FF9E2C', widthSpan: 1.65, hasTrussArch: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stage_line_array_speaker', 'stage_truss_spotlight', 'studio_synth_rack', 'concert_stage_riser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_club', 'retro_vinyl', 'festival_white'], 'neon_club');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.20, 1.80);
    const hasTrussArch = options.hasTrussArch !== undefined ? Boolean(options.hasTrussArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTrussArch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neon_club: {
            cabinet: '#282E3A', panel: '#1D222C', trim: '#B8C4D0', metalDark: '#3A414A',
            deck: '#323946', acoustic: '#1F232B', vinyl: '#16181E', labelA: '#FF3B6B',
            labelB: '#00E5FF', glow: '#00E5FF', glowAlt: '#FF3B6B'
        },
        retro_vinyl: {
            cabinet: '#7A4F2B', panel: '#52341C', trim: '#D4A24C', metalDark: '#34383F',
            deck: '#3A3E47', acoustic: '#2A2724', vinyl: '#18181B', labelA: '#FF9E2C',
            labelB: '#C93B4B', glow: '#FF9E2C', glowAlt: '#00E5FF'
        },
        festival_white: {
            cabinet: '#E4EAF2', panel: '#C5D0DF', trim: '#B8C4D0', metalDark: '#3B4454',
            deck: '#2F3643', acoustic: '#262C36', vinyl: '#17191F', labelA: '#2F6FD6',
            labelB: '#FF3B6B', glow: '#00E5FF', glowAlt: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_club;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boothW: widthSpan * S,
        deckH: 0.84 * S,
        boothD: 0.78 * S,
        plinthH: 0.10 * S,
        topThick: 0.055 * S,
        bodyH: (0.84 - 0.10 - 0.055) * S,
        bodyW: (widthSpan - 0.08) * S,
        bodyD: (0.78 - 0.08) * S,
        frontLipH: 0.115 * S,
        frontLipD: 0.045 * S,
        ttW: 0.42 * S,
        ttH: 0.055 * S,
        ttD: 0.34 * S,
        rPlatter: 0.148 * S,
        mixerW: 0.34 * S,
        mixerH: 0.062 * S,
        mixerD: 0.36 * S,
        rWoofer: 0.135 * S,
        rTweeter: 0.042 * S,
        drawerW: 0.56 * S,
        drawerH: 0.22 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.34 * S,
        trussH: 1.28 * S,
        trussBeam: 0.11 * S,
        rSpot: 0.064 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matCabinet = makeMat('mat_booth_cabinet', 'primary_surface', {
        color: pal.cabinet,
        roughness: colorway === 'retro_vinyl' ? 0.72 : 0.44,
        metalness: 0.04,
        microKind: colorway === 'retro_vinyl' ? 'wood' : 'panel_lines'
    });
    const matPanel = makeMat('mat_booth_panel', 'secondary_trim', {
        color: pal.panel, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_booth_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.52, metalness: 0.10, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_booth_metal_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMetalDark = makeMat('mat_booth_metal_dark', 'metal_hardware', {
        color: pal.metalDark, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.85
    });
    const matAcoustic = makeMat('mat_booth_acoustic', 'cloth_accent', {
        color: pal.acoustic, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matVinyl = makeMat('mat_vinyl_record', 'primary_surface', {
        color: pal.vinyl, roughness: 0.14, metalness: 0.12
    });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matGlowAlt = makeMat('mat_booth_glow_alt', 'emissive_core', {
        color: pal.glowAlt, roughness: 0.14, metalness: 0.05,
        emissive: pal.glowAlt, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.glowAlt, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glowAlt, nightEmissiveIntensity: 1.45
    });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.32, depthWrite: false
    });

    const matFrontLed = makeCanvasDecal('mat_front_led_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B0F1A';
        ctx.fillRect(0, 0, w, h);
        const cols = 16;
        const padX = 28;
        const barW = (w - padX * 2) / cols;
        const heights = [0.35, 0.55, 0.82, 0.68, 0.92, 0.78, 0.48, 0.64, 0.88, 0.95, 0.72, 0.58, 0.84, 0.62, 0.44, 0.32];
        for (let i = 0; i < cols; i++) {
            const segs = Math.round(heights[i] * 10);
            for (let s = 0; s < segs; s++) {
                const bx = padX + i * barW + 4;
                const by = h - 30 - s * 16;
                ctx.fillStyle = s > 7 ? '#FF3B6B' : (s > 4 ? '#FF9E2C' : '#00E5FF');
                ctx.fillRect(bx, by, barW - 8, 11);
            }
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LIVE STAGE MIX', w * 0.5, 44, w - 40);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matMixerFace = makeCanvasDecal('mat_mixer_faceplate', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B4454';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#0D1320';
        ctx.fillRect(40, 28, w - 80, 96);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 52; x < w - 52; x += 8) {
            const y = 76 + Math.sin(x * 0.08) * 24 * Math.cos(x * 0.02);
            if (x === 52) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        for (let c = 0; c < 4; c++) {
            const cx = 76 + c * 118;
            ctx.fillStyle = '#2A303C';
            ctx.fillRect(cx - 24, 150, 48, 220);
            for (let m = 0; m < 8; m++) {
                ctx.fillStyle = m < 2 ? '#FF3B6B' : (m < 4 ? '#FF9E2C' : '#35E38A');
                ctx.fillRect(cx + 30, 165 + m * 20, 14, 12);
            }
        }
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRO-4X CONSOLE', w * 0.5, h - 28, w - 60);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.24, metalness: 0.14,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.18,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
    });

    const matVinylLabelL = makeCanvasDecal('mat_vinyl_label_l', (ctx, w, h) => {
        ctx.fillStyle = pal.labelA;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#181C24';
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SIDE A', w * 0.5, h * 0.28, w * 0.6);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });

    const matVinylLabelR = makeCanvasDecal('mat_vinyl_label_r', (ctx, w, h) => {
        ctx.fillStyle = pal.labelB;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#181C24';
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SIDE B', w * 0.5, h * 0.28, w * 0.6);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });

    const matLaptopScreen = makeCanvasDecal('mat_laptop_daw_screen', (ctx, w, h) => {
        ctx.fillStyle = '#111622';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(24, 34, w - 48, 36);
        ctx.fillStyle = '#FF3B6B';
        ctx.fillRect(24, 92, w - 48, 36);
        ctx.fillStyle = '#1E2738';
        ctx.fillRect(24, 148, w - 48, 82);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('128.0 BPM  SYNC ON', 36, 198, w - 72);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.32,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_club;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_cabinet) matByName.mat_booth_cabinet.color.set(p.cabinet);
        if (matByName.mat_booth_panel) matByName.mat_booth_panel.color.set(p.panel);
        if (matByName.mat_booth_metal_trim) matByName.mat_booth_metal_trim.color.set(p.trim);
        if (matByName.mat_booth_metal_dark) matByName.mat_booth_metal_dark.color.set(p.metalDark);
        if (matByName.mat_booth_deck) matByName.mat_booth_deck.color.set(p.deck);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.35);
            setNightEmissive(matByName.mat_booth_glow, g, 1.65);
        }
        if (matByName.mat_booth_glow_alt) {
            matByName.mat_booth_glow_alt.color.set(p.glowAlt);
            setDayEmissive(matByName.mat_booth_glow_alt, p.glowAlt, 0.28);
            setNightEmissive(matByName.mat_booth_glow_alt, p.glowAlt, 1.45);
        }
    });

    const boothBaseGroup = makeGroup('booth_base_group');
    animGroup.add(boothBaseGroup);

    // 1. Plinth Base & Rubber Leveling Feet
    const footGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.038 * S, 0.028 * S], [0.030 * S, 0.036 * S], [0, 0.036 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`booth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matAcoustic);
            foot.position.set(sx * (L.boothW * 0.5 - 0.11 * S), 0, sz * (L.boothD * 0.5 - 0.11 * S));
            boothBaseGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh('booth_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.02 * S, L.plinthH, L.boothD + 0.02 * S, 0.020 * S, 2, L.smooth)), matMetalDark));
    plinthMesh.position.set(0, 0.024 * S + L.plinthH * 0.5, 0);
    boothBaseGroup.add(plinthMesh);

    const plinthGlowStrip = makeMesh('booth_plinth_glow', makeRoundedBox(L.bodyW * 0.72, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matGlow, false);
    plinthGlowStrip.position.set(0, 0.024 * S + L.plinthH * 0.45, L.boothD * 0.5 + 0.014 * S);
    boothBaseGroup.add(plinthGlowStrip);

    // 2. Main Booth Cabinet Body & Flight-Case Corner Guards
    const bodyCenterY = L.plinthH + L.bodyH * 0.5 + 0.014 * S;
    const cabinetMesh = markNamedPart(makeMesh('booth_cabinet_core', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.024 * S, 2, L.smooth), matCabinet));
    cabinetMesh.position.set(0, bodyCenterY, 0);
    boothBaseGroup.add(cabinetMesh);

    const guardGeo = makeRoundedBox(0.048 * S, L.bodyH + 0.016 * S, 0.048 * S, 0.012 * S, 2, 2.5);
    const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const gx = sx * (L.bodyW * 0.5 - 0.012 * S);
            const gz = sz * (L.bodyD * 0.5 - 0.012 * S);
            const guard = makeMesh(`booth_corner_guard_${tag}`, guardGeo, matTrim);
            guard.position.set(gx, bodyCenterY, gz);
            boothBaseGroup.add(guard);
            for (const ry of [-0.36, 0, 0.36]) {
                const riv = makeMesh(`booth_rivet_${tag}_${ry > 0 ? 't' : (ry < 0 ? 'b' : 'm')}`, rivetGeo, matMetalDark, false);
                riv.rotation.x = Math.PI * 0.5;
                riv.position.set(gx, bodyCenterY + ry * L.bodyH, gz + sz * 0.024 * S);
                boothBaseGroup.add(riv);
            }
        }
    }
    guardGeo.dispose(); rivetGeo.dispose();

    // Recessed Side Carry-Handle Bays (+X / -X)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideBay = makeMesh(`booth_side_bay_${tag}`, makeRecessedPanel(0.046 * S, L.bodyH * 0.52, L.bodyD * 0.54, 0.032 * S, 0.026 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matPanel);
        sideBay.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), bodyCenterY, 0);
        const handleBar = makeMesh(`booth_side_handle_${tag}`, makeRoundedBox(0.022 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.5), matTrim);
        handleBar.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), bodyCenterY + 0.05 * S, 0);
        boothBaseGroup.add(sideBay, handleBar);
    }

    // 3. Audience-Facing Hero Front Facade (+Z): Center LED Visualizer + Flanking Subwoofers
    const ledBayW = L.bodyW * 0.44;
    const ledBayH = L.bodyH * 0.66;
    const ledBayD = 0.052 * S;
    const frontZ = L.bodyD * 0.5;

    const frontLedBay = markNamedPart(makeMesh('booth_front_led_bay', makeRecessedPanel(ledBayW, ledBayH, ledBayD, 0.034 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' }), matMetalDark));
    frontLedBay.position.set(0, bodyCenterY, frontZ + ledBayD * 0.5 - 0.014 * S);
    boothBaseGroup.add(frontLedBay);

    const ledBackPlate = makeMesh('booth_front_led_plate', makeRoundedBox(ledBayW - 0.072 * S, ledBayH - 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.5), matPanel, false);
    ledBackPlate.position.set(0, bodyCenterY, frontZ + ledBayD - 0.032 * S);
    boothBaseGroup.add(ledBackPlate);
    mountSurfaceDecal('booth_front_led_decal', ledBackPlate, matFrontLed, [ledBayW - 0.082 * S, ledBayH - 0.082 * S], { face: '+z', surfaceOffset: 0.0045 });

    const ledGlass = makeMesh('booth_front_led_glass', makeRoundedBox(ledBayW - 0.068 * S, ledBayH - 0.068 * S, 0.006 * S, 0.003 * S, 1, 2.5), matGlass, false);
    ledGlass.position.set(0, bodyCenterY, frontZ + ledBayD - 0.016 * S);
    boothBaseGroup.add(ledGlass);

    // Glowing vertical side accent bars flanking LED screen
    for (const sx of [-1, 1]) {
        const bar = makeMesh(`booth_front_led_bar_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, ledBayH * 0.88, 0.018 * S, 0.005 * S, 1, 2.5), sx > 0 ? matGlow : matGlowAlt, false);
        bar.position.set(sx * (ledBayW * 0.5 + 0.020 * S), bodyCenterY, frontZ + 0.012 * S);
        boothBaseGroup.add(bar);
    }

    // Twin Front Bass Subwoofers
    const subX = ledBayW * 0.5 + (L.bodyW * 0.5 - ledBayW * 0.5) * 0.54;
    const subHousingW = Math.min(0.36 * S, (L.bodyW - ledBayW) * 0.42);
    const subHousingH = L.bodyH * 0.64;
    const wooferConeGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rWoofer * 0.34, 0.022 * S], [L.rWoofer * 0.42, 0.006 * S],
        [L.rWoofer * 0.86, 0.034 * S], [L.rWoofer, 0.028 * S], [L.rWoofer, 0], [0, 0]
    ], 16);
    const wooferRimGeo = makeLatheProfile([
        [L.rWoofer * 0.90, 0], [L.rWoofer * 1.06, 0], [L.rWoofer * 1.06, 0.020 * S],
        [L.rWoofer * 0.92, 0.024 * S], [L.rWoofer * 0.90, 0.010 * S]
    ], 16);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const subFrame = markNamedPart(makeMesh(`booth_front_sub_${tag}`, makeRecessedPanel(subHousingW, subHousingH, 0.044 * S, 0.026 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' }), matPanel));
        subFrame.position.set(sx * subX, bodyCenterY, frontZ + 0.010 * S);
        const cone = makeMesh(`booth_sub_cone_${tag}`, wooferConeGeo, matAcoustic);
        cone.rotation.x = Math.PI * 0.5;
        cone.position.set(sx * subX, bodyCenterY - 0.015 * S, frontZ + 0.014 * S);
        const rim = makeMesh(`booth_sub_rim_${tag}`, wooferRimGeo, matTrim);
        rim.rotation.x = Math.PI * 0.5;
        rim.position.set(sx * subX, bodyCenterY - 0.015 * S, frontZ + 0.018 * S);
        boothBaseGroup.add(subFrame, cone, rim);
    }
    wooferConeGeo.dispose(); wooferRimGeo.dispose();

    // 4. Tabletop Deck & Raised Audience-Side Cable Shield
    const deckMesh = markNamedPart(makeMesh('booth_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, L.topThick, L.boothD, 0.018 * S, 2, L.smooth)), matDeck));
    deckMesh.position.set(0, L.deckH - L.topThick * 0.5, 0);
    boothBaseGroup.add(deckMesh);

    const frontLip = markNamedPart(makeMesh('booth_front_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.04 * S, L.frontLipH, L.frontLipD, 0.014 * S, 2, L.smooth)), matCabinet));
    frontLip.position.set(0, L.deckH + L.frontLipH * 0.5 - 0.010 * S, L.boothD * 0.5 - L.frontLipD * 0.5 - 0.012 * S);
    const frontLipGlow = makeMesh('booth_front_lip_glow', makeRoundedBox(L.boothW * 0.62, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    frontLipGlow.position.set(0, L.deckH + L.frontLipH - 0.022 * S, L.boothD * 0.5 - 0.008 * S);
    boothBaseGroup.add(frontLip, frontLipGlow);

    // 5. Twin Direct-Drive Turntables + Spinning Platters + Articulated Tonearms
    const ttOffsetX = L.mixerW * 0.5 + L.ttW * 0.5 + 0.045 * S;
    const ttZ = -0.02 * S;
    const platterGeo = makeLatheProfile([
        [0, 0], [L.rPlatter, 0], [L.rPlatter * 0.96, 0.016 * S], [0, 0.016 * S]
    ], 20);
    const vinylGeo = makeLatheProfile([
        [0, 0], [L.rPlatter * 0.92, 0], [L.rPlatter * 0.92, 0.006 * S], [0, 0.006 * S]
    ], 20);
    const spindleGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.005 * S, 0.018 * S], [0, 0.020 * S]
    ], 8);
    const toneBaseGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.024 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tx = sx * ttOffsetX;
        const ttBody = markNamedPart(makeMesh(`turntable_deck_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.ttW, L.ttH, L.ttD, 0.012 * S, 2, 2.5)), matMetalDark));
        ttBody.position.set(tx, L.deckH + L.ttH * 0.5 - 0.005 * S, ttZ);
        boothBaseGroup.add(ttBody);

        const platterX = tx - sx * 0.036 * S;
        const platterY = L.deckH + L.ttH - 0.005 * S;
        const platterPivot = markNamedPart(mountPivotAtLocal(`platter_${tag}_pivot`, animGroup, [platterX, platterY, ttZ], {
            role: 'turntable_platter', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
        }));
        const platterMesh = makeMesh(`turntable_platter_${tag}`, platterGeo, matTrim);
        const vinylMesh = makeMesh(`turntable_vinyl_${tag}`, vinylGeo, matVinyl);
        vinylMesh.position.set(0, 0.015 * S, 0);
        const spindleMesh = makeMesh(`turntable_spindle_${tag}`, spindleGeo, matTrim, false);
        spindleMesh.position.set(0, 0.020 * S, 0);
        platterPivot.add(platterMesh, vinylMesh, spindleMesh);
        mountSurfaceDecal(`turntable_label_${tag}`, vinylMesh, sx > 0 ? matVinylLabelL : matVinylLabelR, [L.rPlatter * 0.68, L.rPlatter * 0.68], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        // Pitch slider & start/stop button
        const pitchTrack = makeMesh(`turntable_pitch_track_${tag}`, makeRoundedBox(0.022 * S, 0.008 * S, 0.12 * S, 0.003 * S, 1, 2.5), matAcoustic, false);
        pitchTrack.position.set(tx + sx * (L.ttW * 0.38), platterY + 0.003 * S, ttZ - 0.04 * S);
        const pitchKnob = makeMesh(`turntable_pitch_knob_${tag}`, makeRoundedBox(0.026 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5), matTrim, false);
        pitchKnob.position.set(tx + sx * (L.ttW * 0.38), platterY + 0.010 * S, ttZ - 0.02 * S);
        const startBtn = makeMesh(`turntable_start_btn_${tag}`, makeRoundedBox(0.036 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.5), sx > 0 ? matGlow : matGlowAlt, false);
        startBtn.position.set(tx - sx * (L.ttW * 0.38), platterY + 0.004 * S, ttZ - L.ttD * 0.34);
        boothBaseGroup.add(pitchTrack, pitchKnob, startBtn);

        // Tonearm Pivot + S-Curved Arm
        const armBaseX = tx + sx * (L.ttW * 0.36);
        const armBaseZ = ttZ + L.ttD * 0.28;
        const toneBase = makeMesh(`tonearm_base_${tag}`, toneBaseGeo, matTrim);
        toneBase.position.set(armBaseX, platterY - 0.004 * S, armBaseZ);
        boothBaseGroup.add(toneBase);

        const tonePivot = markNamedPart(mountPivotAtLocal(`tonearm_${tag}_pivot`, animGroup, [armBaseX, platterY + 0.018 * S, armBaseZ], {
            role: 'tonearm_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-28, 12] }
        }));
        const toneOff = makeOffsetGroup(tonePivot, `tonearm_${tag}_offset`, { rot: [0, sx * 0.22, 0] });
        const armTube = makeMesh(`tonearm_tube_${tag}`, makeTaperedTube([
            [0, 0, 0.032 * S], [0, 0.004 * S, 0], [-sx * 0.012 * S, 0.004 * S, -0.10 * S],
            [-sx * 0.048 * S, 0.002 * S, -0.18 * S], [-sx * 0.072 * S, -0.004 * S, -0.21 * S]
        ], 0.0055 * S, 10, 6), matTrim, false);
        const cartridge = makeMesh(`tonearm_headshell_${tag}`, makeRoundedBox(0.018 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.5), matMetalDark, false);
        cartridge.position.set(-sx * 0.076 * S, -0.006 * S, -0.215 * S);
        toneOff.add(armTube, cartridge);
    }
    platterGeo.dispose(); vinylGeo.dispose(); spindleGeo.dispose(); toneBaseGeo.dispose();

    // 6. Center 4-Channel Pro DJ Mixer
    const mixerBody = markNamedPart(makeMesh('dj_mixer_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.mixerW, L.mixerH, L.mixerD, 0.014 * S, 2, 2.5)), matMetalDark));
    mixerBody.position.set(0, L.deckH + L.mixerH * 0.5 - 0.005 * S, ttZ);
    boothBaseGroup.add(mixerBody);
    mountSurfaceDecal('dj_mixer_decal', mixerBody, matMixerFace, [L.mixerW - 0.032 * S, L.mixerD - 0.032 * S], { face: '+y', surfaceOffset: 0.0045 });

    const mixerTopY = L.deckH + L.mixerH - 0.005 * S;
    const knobGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.009 * S, 0.016 * S], [0, 0.016 * S]], 8);
    const faderGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const cx = (-0.105 + c * 0.070) * S;
        const fader = makeMesh(`mixer_fader_${c + 1}`, faderGeo, matTrim, false);
        fader.position.set(cx, mixerTopY + 0.007 * S, ttZ - 0.055 * S + (c % 2 === 0 ? 0.016 * S : -0.012 * S));
        boothBaseGroup.add(fader);
        for (let r = 0; r < 2; r++) {
            const kn = makeMesh(`mixer_eq_knob_${c + 1}_${r + 1}`, knobGeo, r === 0 ? matAcoustic : matTrim, false);
            kn.position.set(cx, mixerTopY, ttZ + (0.045 + r * 0.042) * S);
            boothBaseGroup.add(kn);
        }
        const pad = makeMesh(`mixer_pad_${c + 1}`, makeRoundedBox(0.042 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.5), c % 2 === 0 ? matGlow : matGlowAlt, false);
        pad.position.set(cx, mixerTopY + 0.003 * S, ttZ - 0.125 * S);
        boothBaseGroup.add(pad);
    }
    const crossfader = makeMesh('mixer_crossfader', makeRoundedBox(0.024 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.5), matGlow, false);
    crossfader.position.set(0.018 * S, mixerTopY + 0.007 * S, ttZ - 0.155 * S);
    boothBaseGroup.add(crossfader);
    knobGeo.dispose(); faderGeo.dispose();

    // 7. Flanking Stage Monitor Speakers + Asymmetric Laptop Stand (+X) & Headphones (-X)
    const monW = 0.20 * S, monH = 0.26 * S, monD = 0.18 * S;
    const monWooferGeo = makeLatheProfile([[0, 0.006 * S], [0.055 * S, 0.014 * S], [0.062 * S, 0], [0, 0]], 12);
    const monTweetGeo = makeLatheProfile([[0, 0.004 * S], [L.rTweeter * 0.65, 0.010 * S], [L.rTweeter * 0.72, 0], [0, 0]], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const mx = sx * (L.boothW * 0.5 - 0.16 * S);
        const mz = L.boothD * 0.5 - 0.16 * S;
        const monGroup = makeGroup(`stage_monitor_${tag}`);
        monGroup.position.set(mx, L.deckH + 0.08 * S, mz);
        monGroup.rotation.set(0.14, sx * -0.45, 0);
        const monPed = makeMesh(`monitor_pedestal_${tag}`, makeRoundedBox(0.11 * S, 0.09 * S, 0.11 * S, 0.010 * S, 1, 2.5), matMetalDark);
        monPed.position.set(mx, L.deckH + 0.036 * S, mz);
        boothBaseGroup.add(monPed);

        const monCab = markNamedPart(makeMesh(`monitor_cab_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, monD, 0.016 * S, 2, 2.5)), matCabinet));
        monCab.position.set(0, monH * 0.5, 0);
        const mWoof = makeMesh(`monitor_woofer_${tag}`, monWooferGeo, matAcoustic);
        mWoof.rotation.x = -Math.PI * 0.5;
        mWoof.position.set(0, monH * 0.36, -monD * 0.5);
        const mTweet = makeMesh(`monitor_tweeter_${tag}`, monTweetGeo, matTrim);
        mTweet.rotation.x = -Math.PI * 0.5;
        mTweet.position.set(0, monH * 0.74, -monD * 0.5);
        monGroup.add(monCab, mWoof, mTweet);
        boothBaseGroup.add(monGroup);
    }
    monWooferGeo.dispose(); monTweetGeo.dispose();

    // Asymmetric Left (+X) Laptop Riser Stand + DAW Laptop
    const lapX = ttOffsetX + 0.04 * S;
    const lapZ = L.boothD * 0.5 - 0.21 * S;
    const standBase = makeMesh('laptop_stand_base', makeRoundedBox(0.22 * S, 0.016 * S, 0.16 * S, 0.005 * S, 1, 2.5), matMetalDark);
    standBase.position.set(lapX, L.deckH + 0.006 * S, lapZ);
    boothBaseGroup.add(standBase);
    makeStrutBetween('laptop_stand_post', [lapX, L.deckH + 0.01 * S, lapZ + 0.02 * S], [lapX, L.deckH + 0.20 * S, lapZ - 0.02 * S], 0.014 * S, matTrim, { parent: boothBaseGroup });

    const lapGroup = makeGroup('dj_laptop_group');
    lapGroup.position.set(lapX, L.deckH + 0.20 * S, lapZ - 0.02 * S);
    lapGroup.rotation.set(0, -0.22, 0);
    const lapDeck = makeMesh('dj_laptop_base', makeRoundedBox(0.30 * S, 0.014 * S, 0.20 * S, 0.005 * S, 1, 2.5), matTrim);
    lapDeck.rotation.x = 0.20;
    const lapLid = makeMesh('dj_laptop_lid', makeRoundedBox(0.30 * S, 0.19 * S, 0.012 * S, 0.005 * S, 1, 2.5), matTrim);
    lapLid.position.set(0, 0.10 * S, 0.092 * S);
    lapLid.rotation.x = -0.18;
    lapGroup.add(lapDeck, lapLid);
    boothBaseGroup.add(lapGroup);
    mountSurfaceDecal('dj_laptop_screen_decal', lapLid, matLaptopScreen, [0.27 * S, 0.16 * S], { face: '-z', surfaceOffset: 0.0045 });

    // Asymmetric Right (-X) Headphones on Side Hook + Stage Gooseneck Mic
    const hpX = -L.bodyW * 0.5 - 0.032 * S;
    const hpY = L.deckH - 0.12 * S;
    const hpHook = makeMesh('headphone_hook', makeRoundedBox(0.055 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTrim);
    hpHook.position.set(hpX + 0.015 * S, hpY, -0.06 * S);
    const hpBand = makeMesh('headphone_band', makeTaperedTube([
        [0, 0, -0.055 * S], [0, 0.032 * S, 0], [0, 0, 0.055 * S], [0, -0.075 * S, 0.072 * S]
    ], 0.010 * S, 10, 6), matAcoustic);
    hpBand.position.set(hpX - 0.008 * S, hpY - 0.012 * S, -0.06 * S);
    const earcupGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.040 * S, 0.022 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]], 10);
    for (const sz of [-1, 1]) {
        const cup = makeMesh(`headphone_cup_${sz > 0 ? 'f' : 'b'}`, earcupGeo, matMetalDark);
        cup.rotation.x = sz * Math.PI * 0.5;
        cup.position.set(hpX - 0.008 * S, hpY - 0.088 * S, -0.06 * S + sz * 0.054 * S);
        boothBaseGroup.add(cup);
    }
    earcupGeo.dispose();
    boothBaseGroup.add(hpHook, hpBand);

    const micBase = makeMesh('stage_mic_base', makeRoundedBox(0.05 * S, 0.02 * S, 0.05 * S, 0.006 * S, 1, 2.5), matMetalDark);
    micBase.position.set(-L.mixerW * 0.5 - 0.04 * S, L.deckH + 0.008 * S, L.boothD * 0.5 - 0.14 * S);
    const micNeck = makeMesh('stage_mic_gooseneck', makeTaperedTube([
        [-L.mixerW * 0.5 - 0.04 * S, L.deckH + 0.015 * S, L.boothD * 0.5 - 0.14 * S],
        [-L.mixerW * 0.5 - 0.03 * S, L.deckH + 0.16 * S, L.boothD * 0.5 - 0.18 * S],
        [-L.mixerW * 0.5 + 0.02 * S, L.deckH + 0.24 * S, L.boothD * 0.5 - 0.26 * S]
    ], 0.0065 * S, 10, 6), matAcoustic, false);
    const micHead = makeMesh('stage_mic_head', new THREE.SphereGeometry(0.022 * S, 8, 6), matTrim, false);
    micHead.position.set(-L.mixerW * 0.5 + 0.02 * S, L.deckH + 0.245 * S, L.boothD * 0.5 - 0.265 * S);
    boothBaseGroup.add(micBase, micNeck, micHead);

    // 8. Rear Operator Side (-Z): Recessed Bay + Sliding Vinyl/Gear Drawer + Amp Vent + Cable Tray
    const rearZ = -L.bodyD * 0.5;
    const rearBayY = L.deckH - L.topThick - L.drawerH * 0.5 - 0.065 * S;
    const rearAlcove = markNamedPart(makeMesh('booth_rear_alcove', makeRecessedPanel(L.drawerW + 0.07 * S, L.drawerH + 0.07 * S, 0.06 * S, 0.030 * S, 0.038 * S, 0.008 * S, { upAxis: '-z' }), matPanel));
    rearAlcove.position.set(0, rearBayY, rearZ - 0.010 * S);
    boothBaseGroup.add(rearAlcove);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, rearBayY, rearZ - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_gear_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('booth_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matMetalDark));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('booth_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matCabinet);
    drawerFace.position.set(0, 0, -0.008 * S);
    const drawerHandle = makeMesh('booth_drawer_handle', makeRoundedBox(0.18 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5), matTrim);
    drawerHandle.position.set(0, 0.01 * S, -0.028 * S);
    drawerOff.add(drawerBox, drawerFace, drawerHandle);

    // Vinyl Record Sleeves Stored Inside Rear Drawer
    const sleeveGeo = makeRoundedBox(0.018 * S, 0.16 * S, 0.24 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const slv = makeMesh(`drawer_vinyl_sleeve_${i + 1}`, sleeveGeo, i % 2 === 0 ? matGlow : matTrim, false);
        slv.position.set((-0.16 + i * 0.055) * S, 0.015 * S, L.drawerD * 0.48);
        slv.rotation.z = (i - 1.5) * 0.04;
        drawerOff.add(slv);
    }
    sleeveGeo.dispose();

    // Rear Amplifier Louver Panels & Lower Cable Management Trough
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rx = sx * (L.drawerW * 0.5 + (L.bodyW * 0.5 - L.drawerW * 0.5) * 0.52);
        const ampBay = makeMesh(`booth_rear_amp_${tag}`, makeRecessedPanel(Math.min(0.32 * S, (L.bodyW - L.drawerW) * 0.40), L.bodyH * 0.56, 0.040 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matPanel);
        ampBay.position.set(rx, bodyCenterY, rearZ - 0.006 * S);
        boothBaseGroup.add(ampBay);
        for (let v = 0; v < 4; v++) {
            const louver = makeMesh(`booth_rear_louver_${tag}_${v + 1}`, makeRoundedBox(Math.min(0.22 * S, (L.bodyW - L.drawerW) * 0.28), 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetalDark, false);
            louver.position.set(rx, bodyCenterY + (-0.11 + v * 0.072) * S, rearZ - 0.014 * S);
            boothBaseGroup.add(louver);
        }
    }
    const cableTray = markNamedPart(makeMesh('booth_rear_cable_tray', makeRecessedPanel(L.bodyW * 0.62, 0.08 * S, 0.085 * S, 0.014 * S, 0.058 * S, 0.005 * S, { upAxis: '+y' }), matMetalDark));
    cableTray.position.set(0, L.plinthH + 0.14 * S, rearZ - 0.036 * S);
    const powerConduit = makeMesh('booth_rear_conduit', makeTaperedTube([
        [-L.bodyW * 0.26, L.plinthH + 0.14 * S, rearZ - 0.04 * S],
        [0, L.plinthH + 0.09 * S, rearZ - 0.06 * S],
        [L.bodyW * 0.26, L.plinthH + 0.14 * S, rearZ - 0.04 * S]
    ], 0.012 * S, 10, 6), matAcoustic, false);
    boothBaseGroup.add(cableTray, powerConduit);

    // 9. Overhead Stage Lighting Truss Arch (Structure Knob)
    const trussGroup = makeGroup('stage_truss_arch_group');
    if (hasTrussArch) {
        animGroup.add(trussGroup);
        const postX = L.boothW * 0.5 - 0.10 * S;
        const postZ = L.boothD * 0.5 - 0.12 * S;
        const postBaseY = L.deckH - 0.015 * S;
        const postTopY = L.deckH + L.trussH;
        const railR = 0.014 * S;
        const braceR = 0.009 * S;
        const off = L.trussBeam * 0.42;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * postX;
            const plate = makeMesh(`truss_mount_plate_${tag}`, makeRoundedBox(L.trussBeam + 0.04 * S, 0.024 * S, L.trussBeam + 0.04 * S, 0.006 * S, 1, 2.5), matMetalDark);
            plate.position.set(px, L.deckH + 0.008 * S, postZ);
            trussGroup.add(plate);

            const corners = [[-off, -off], [off, -off], [-off, off], [off, off]];
            for (let c = 0; c < 4; c++) {
                makeStrutBetween(`truss_post_${tag}_${c}`, [px + corners[c][0], postBaseY, postZ + corners[c][1]], [px + corners[c][0], postTopY, postZ + corners[c][1]], railR, matTrim, { parent: trussGroup, radialSeg: 6 });
            }
            const segs = 4;
            for (let s = 0; s < segs; s++) {
                const y0 = postBaseY + (s / segs) * L.trussH;
                const y1 = postBaseY + ((s + 1) / segs) * L.trussH;
                const flip = s % 2 === 0 ? 1 : -1;
                makeStrutBetween(`truss_diag_f_${tag}_${s}`, [px - flip * off, y0, postZ + off], [px + flip * off, y1, postZ + off], braceR, matTrim, { parent: trussGroup, radialSeg: 6 });
                makeStrutBetween(`truss_diag_b_${tag}_${s}`, [px + flip * off, y0, postZ - off], [px - flip * off, y1, postZ - off], braceR, matTrim, { parent: trussGroup, radialSeg: 6 });
            }
            const cap = makeMesh(`truss_corner_block_${tag}`, makeRoundedBox(L.trussBeam + 0.03 * S, L.trussBeam + 0.03 * S, L.trussBeam + 0.03 * S, 0.012 * S, 1, 2.5), matMetalDark);
            cap.position.set(px, postTopY, postZ);
            trussGroup.add(cap);
        }

        // Top Horizontal Box-Truss Crossbar
        const topOffsets = [[-off, -off], [off, -off], [-off, off], [off, off]];
        for (let c = 0; c < 4; c++) {
            makeStrutBetween(`truss_top_rail_${c}`, [-postX, postTopY + topOffsets[c][0], postZ + topOffsets[c][1]], [postX, postTopY + topOffsets[c][0], postZ + topOffsets[c][1]], railR, matTrim, { parent: trussGroup, radialSeg: 6 });
        }
        const hSegs = 6;
        for (let s = 0; s < hSegs; s++) {
            const x0 = -postX + (s / hSegs) * (postX * 2);
            const x1 = -postX + ((s + 1) / hSegs) * (postX * 2);
            const flip = s % 2 === 0 ? 1 : -1;
            makeStrutBetween(`truss_top_diag_${s}`, [x0, postTopY - flip * off, postZ + off], [x1, postTopY + flip * off, postZ + off], braceR, matTrim, { parent: trussGroup, radialSeg: 6 });
        }

        // Twin Moving-Head Stage Spotlights + Center Strobe Bar
        const spotGeo = makeLatheProfile([
            [0, 0], [L.rSpot * 0.72, 0], [L.rSpot, 0.09 * S], [L.rSpot * 0.92, 0.14 * S], [0, 0.14 * S]
        ], 12);
        const lensGeo = new THREE.CylinderGeometry(L.rSpot * 0.78, L.rSpot * 0.78, 0.014 * S, 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sxPos = sx * (postX * 0.56);
            const yoke = makeMesh(`stage_spot_yoke_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.036 * S, 0.008 * S, 1, 2.5), matMetalDark);
            yoke.position.set(sxPos, postTopY - 0.085 * S, postZ);
            const spotGroup = makeGroup(`stage_spot_head_${tag}`);
            spotGroup.position.set(sxPos, postTopY - 0.14 * S, postZ);
            spotGroup.rotation.set(0.55, sx * -0.25, 0);
            const housing = markNamedPart(makeMesh(`stage_spot_housing_${tag}`, spotGeo, matMetalDark));
            housing.rotation.x = Math.PI * 0.5;
            housing.position.set(0, 0, -0.06 * S);
            const lens = makeMesh(`stage_spot_lens_${tag}`, lensGeo, sx > 0 ? matGlow : matGlowAlt, false);
            lens.rotation.x = Math.PI * 0.5;
            lens.position.set(0, 0, 0.078 * S);
            spotGroup.add(housing, lens);
            trussGroup.add(yoke, spotGroup);
        }
        spotGeo.dispose(); lensGeo.dispose();

        const strobeBar = makeMesh('truss_strobe_housing', makeRoundedBox(L.boothW * 0.34, 0.065 * S, 0.065 * S, 0.012 * S, 1, 2.5), matMetalDark);
        strobeBar.position.set(0, postTopY - 0.095 * S, postZ);
        const strobeGlow = makeMesh('truss_strobe_lens', makeRoundedBox(L.boothW * 0.28, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.5), matGlow, false);
        strobeGlow.position.set(0, postTopY - 0.095 * S, postZ + 0.032 * S);
        trussGroup.add(strobeBar, strobeGlow);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deckH + L.mixerH, ttZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasTrussArch ? L.deckH + L.trussH + 0.07 * S : L.deckH + L.frontLipH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(boothBaseGroup, { name: 'col_booth_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasTrussArch) {
        addAutoCollider(trussGroup, { name: 'col_booth_truss', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}