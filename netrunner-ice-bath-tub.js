// Asset: netrunner_ice_bath_tub | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'netrunner_ice_bath_tub',
    name: 'Netrunner Ice Bath Tub',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cryo_immersion_tub', 'netrunner_station', 'openable_cryo_hood', 'sliding_cryo_drawer'],
    sceneTags: ['netrunner', 'cyberpunk', 'ice_bath', 'cryo_tub', 'hospital', 'clinic', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'night_city_slate', options: ['night_city_slate', 'trauma_clinic_white', 'chrome_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubLength: { type: 'number', group: 'proportion', default: 1.85, min: 1.60, max: 2.10, step: 0.05 },
        hasNeuralRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.30, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Night City Netrunner Tub', values: { colorway: 'night_city_slate', accentColor: '', tubLength: 1.85, hasNeuralRig: true, openAmount: 0.30, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Plunge', values: { colorway: 'trauma_clinic_white', accentColor: '', tubLength: 1.60, hasNeuralRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Cryo Rig', values: { colorway: 'chrome_hazard', accentColor: '', tubLength: 2.10, hasNeuralRig: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Deep Dive Night Mode', values: { colorway: 'night_city_slate', accentColor: '#00E5FF', tubLength: 1.80, hasNeuralRig: true, openAmount: 0.55, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Trauma Basin', values: { colorway: 'trauma_clinic_white', accentColor: '#FF3B6B', tubLength: 1.95, hasNeuralRig: false, openAmount: 0.45, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['netrunner_cyberdeck_chair', 'cyberpunk_server_rack', 'ripperdoc_med_cart', 'neon_cryo_vending_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['night_city_slate', 'trauma_clinic_white', 'chrome_hazard'], 'night_city_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubLength = clamp(options.tubLength, 1.60, 2.10, 1.85);
    const hasNeuralRig = options.hasNeuralRig !== undefined ? Boolean(options.hasNeuralRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.30);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tubLength, hasNeuralRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        night_city_slate: {
            shell: '#3B4352', trim: '#232832', metal: '#B8C4D0', brass: '#D4A24C',
            cushion: '#C93B4B', water: '#58BEDE', ice: '#D6F3FF', glass: '#8FD3F4',
            glow: '#00E5FF', warn: '#FF3B6B'
        },
        trauma_clinic_white: {
            shell: '#E4EBF2', trim: '#323E4D', metal: '#BAC6D2', brass: '#D4A24C',
            cushion: '#2F6FD6', water: '#66CCE8', ice: '#E3F7FF', glass: '#9CDCF8',
            glow: '#00E5FF', warn: '#FF9E2C'
        },
        chrome_hazard: {
            shell: '#505864', trim: '#22262E', metal: '#C6D1DC', brass: '#E0A838',
            cushion: '#D97B29', water: '#4FAEC9', ice: '#CBEBF7', glass: '#85C8E8',
            glow: '#FF9E2C', warn: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.night_city_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalW = tubLength * S;
    const chillerW = 0.44 * S;
    const basinW = totalW - chillerW + 0.04 * S;
    const tubD = 0.90 * S;
    const footH = 0.055 * S;
    const plinthH = 0.14 * S;
    const basinH = 0.48 * S;
    const wallThick = 0.085 * S;
    const tubTopY = footH + plinthH + basinH - 0.020 * S;
    const chillerH = 0.74 * S;
    const basinX = -chillerW * 0.5 + 0.02 * S;
    const chillerX = basinW * 0.5 - 0.02 * S;
    const innerW = basinW - wallThick * 2;
    const innerD = tubD - wallThick * 2;
    const waterY = tubTopY - 0.11 * S;
    const drawerW = Math.min(0.46 * S, basinW * 0.38);
    const drawerH = 0.13 * S;
    const drawerD = 0.34 * S;
    const drawerStroke = 0.24 * S;
    const lidW = basinW - 0.06 * S;
    const lidD = tubD - wallThick * 0.9;
    const lidArchH = 0.15 * S;

    const L = strictLayout({
        S, totalW, chillerW, basinW, tubD, footH, plinthH, basinH, wallThick,
        tubTopY, chillerH, basinX, chillerX, innerW, innerD, waterY,
        drawerW, drawerH, drawerD, drawerStroke,
        drawerY: footH + plinthH + 0.11 * S,
        lidW, lidD, lidArchH,
        lidHingeZ: -tubD * 0.5 + wallThick * 0.52,
        lidMaxDeg: 68,
        smooth: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_tub_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_tub_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_tub_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tub_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCushion = makeMat('mat_tub_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matWater = makeMat('mat_cryo_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.38 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });
    const matIce = makeMat('mat_cryo_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.80, depthWrite: false, side: THREE.FrontSide
    });
    const matHoodGlass = makeMat('mat_hood_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cryo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarn = makeMat('mat_cryo_warn', 'emissive_core', {
        color: pal.warn, roughness: 0.16, metalness: 0.05,
        emissive: pal.warn, emissiveIntensity: nightMode ? 1.30 : 0.25,
        dayEmissive: pal.warn, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.warn, nightEmissiveIntensity: 1.30
    });

    const matConsoleDecal = makeCanvasDecal('decal_cryo_console', (ctx, w, h) => {
        ctx.fillStyle = '#0B131E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('CRYO-BATH MK.IV', 28, 56, w - 56);
        ctx.fillStyle = '#E8F7FF';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('-4.2 C', 28, 134, 220);
        ctx.fillStyle = pal.warn;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('NEURAL SYNC 98%', 256, 118, w - 280);
        for (let i = 0; i < 10; i++) {
            ctx.fillStyle = i < 8 ? glowHex : '#23384A';
            ctx.fillRect(28 + i * 44, 174, 34, 44);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matGaugeDecal = makeCanvasDecal('decal_cryo_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#111924';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#B8C4D0'; ctx.lineWidth = 8; ctx.stroke();
        ctx.strokeStyle = glowHex; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, Math.PI * 0.8, Math.PI * 1.85); ctx.stroke();
        ctx.strokeStyle = pal.warn; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, Math.PI * 1.85, Math.PI * 2.2); ctx.stroke();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.55, cy - r * 0.36); ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#CFEFFF'; ctx.font = 'bold 22px monospace'; ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.52, r);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.15,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
    });

    const matHudDecal = makeCanvasDecal('decal_neural_hud', (ctx, w, h) => {
        ctx.fillStyle = '#09121C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex; ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex; ctx.font = 'bold 28px monospace';
        ctx.fillText('NETLINK // ICE-CORE TELEMETRY', 24, 48, w - 48);
        ctx.strokeStyle = glowHex; ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = 24; x <= w - 24; x += 8) {
            const t = (x - 24) / (w - 48);
            const y = 132 + Math.sin(t * Math.PI * 10) * 28 * Math.sin(t * Math.PI);
            if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#B8E8FF'; ctx.font = 'bold 22px monospace';
        ctx.fillText('CORE: 34.1 C   ICE: -4.2 C   LINK: LOCKED', 24, 218, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.night_city_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tub_shell) matByName.mat_tub_shell.color.set(p.shell);
        if (matByName.mat_tub_trim) matByName.mat_tub_trim.color.set(p.trim);
        if (matByName.mat_tub_metal) matByName.mat_tub_metal.color.set(p.metal);
        if (matByName.mat_tub_brass) matByName.mat_tub_brass.color.set(p.brass);
        if (matByName.mat_tub_cushion) matByName.mat_tub_cushion.color.set(p.cushion);
        if (matByName.mat_cryo_water) {
            matByName.mat_cryo_water.color.set(p.water);
            setDayEmissive(matByName.mat_cryo_water, g, 0.10);
            setNightEmissive(matByName.mat_cryo_water, g, 0.38);
        }
        if (matByName.mat_cryo_glow) {
            matByName.mat_cryo_glow.color.set(g);
            setDayEmissive(matByName.mat_cryo_glow, g, 0.35);
            setNightEmissive(matByName.mat_cryo_glow, g, 1.55);
        }
        if (matByName.mat_cryo_warn) {
            matByName.mat_cryo_warn.color.set(p.warn);
            setDayEmissive(matByName.mat_cryo_warn, p.warn, 0.25);
            setNightEmissive(matByName.mat_cryo_warn, p.warn, 1.30);
        }
    });

    const footGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.018 * S],
        [0.036 * S, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]
    ], 12);
    const footXs = [L.basinX - L.basinW * 0.42, L.basinX + L.basinW * 0.36, L.chillerX + L.chillerW * 0.28];
    for (const [ix, fx] of footXs.entries()) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`tub_foot_${ix}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(fx, 0, sz * (L.tubD * 0.5 - 0.11 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh(
        'tub_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.basinW + 0.03 * S, L.plinthH, L.tubD + 0.03 * S, 0.022 * S, 2, L.smooth)),
        matTrim
    ));
    plinthMesh.position.set(L.basinX, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthMesh);

    const basinMesh = markNamedPart(makeMesh(
        'tub_basin_shell',
        makeRecessedPanel(L.basinW, L.basinH, L.tubD, L.wallThick, L.basinH * 0.74, 0.024 * S, { upAxis: '+y' }),
        matShell
    ));
    basinMesh.position.set(L.basinX, L.footH + L.plinthH + L.basinH * 0.5 - 0.020 * S, 0);
    animGroup.add(basinMesh);

    const rimBumperF = makeMesh('tub_rim_bumper_f', bakeConvexEdgeHighlight(makeRoundedBox(L.basinW - 0.08 * S, 0.032 * S, 0.036 * S, 0.012 * S, 2, 2.5)), matTrim);
    rimBumperF.position.set(L.basinX, L.tubTopY + 0.010 * S, L.tubD * 0.5 - L.wallThick * 0.48);
    const rimBumperL = makeMesh('tub_rim_bumper_l', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, L.tubD - 0.12 * S, 0.012 * S, 2, 2.5)), matTrim);
    rimBumperL.position.set(L.basinX - L.basinW * 0.5 + L.wallThick * 0.48, L.tubTopY + 0.010 * S, 0);
    animGroup.add(rimBumperF, rimBumperL);

    const underglowF = makeMesh('tub_underglow_strip_f', makeRoundedBox(L.basinW * 0.72, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.6), matGlow, false);
    underglowF.position.set(L.basinX, L.footH + 0.016 * S, L.tubD * 0.5 + 0.014 * S);
    animGroup.add(underglowF);

    const slushMesh = markNamedPart(makeMesh(
        'cryo_slush_surface',
        makeRoundedBox(L.innerW - 0.014 * S, 0.06 * S, L.innerD - 0.014 * S, 0.014 * S, 2, 2.4),
        matWater
    ));
    slushMesh.position.set(L.basinX, L.waterY, 0);
    animGroup.add(slushMesh);

    const iceCoords = [
        [-0.36, -0.18, 0.13, 0.09, 0.11], [-0.14, 0.14, 0.15, 0.10, 0.13],
        [0.08, -0.16, 0.14, 0.08, 0.12], [0.28, 0.10, 0.16, 0.10, 0.14],
        [-0.24, 0.02, 0.11, 0.08, 0.10], [0.02, 0.20, 0.12, 0.09, 0.11],
        [0.34, -0.14, 0.13, 0.09, 0.12], [-0.05, -0.02, 0.14, 0.09, 0.12],
        [0.18, -0.04, 0.11, 0.08, 0.10], [-0.30, 0.19, 0.12, 0.08, 0.11]
    ];
    for (const [i, [ix, iz, bw, bh, bd]] of iceCoords.entries()) {
        const iceGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(bw * S, bh * S, bd * S, 0.014 * S, 1, 2.1)));
        const iceBlock = makeMesh(`cryo_ice_block_${i}`, iceGeo, matIce, false);
        iceBlock.position.set(L.basinX + ix * L.innerW, L.waterY + 0.026 * S, iz * L.innerD);
        iceBlock.rotation.set((rand() - 0.5) * 0.28, rand() * Math.PI * 2, (rand() - 0.5) * 0.28);
        animGroup.add(iceBlock);
    }

    const nozzleGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.045 * S], [0, 0.045 * S]], 10);
    for (const sz of [-1, 1]) {
        const jet = makeMesh(`cryo_jet_nozzle_${sz > 0 ? 'f' : 'b'}`, nozzleGeo, matMetal);
        jet.rotation.z = Math.PI * 0.5;
        jet.position.set(L.basinX + L.innerW * 0.5 + 0.008 * S, L.waterY + 0.045 * S, sz * L.innerD * 0.26);
        animGroup.add(jet);
    }
    nozzleGeo.dispose();

    const bolsterX = L.basinX - L.basinW * 0.5 + L.wallThick * 0.95;
    const bolster = markNamedPart(makeMesh(
        'headrest_bolster',
        makeRoundedBox(0.14 * S, 0.11 * S, L.innerD * 0.62, 0.042 * S, 3, 2.2),
        matCushion
    ));
    bolster.position.set(bolsterX, L.tubTopY + 0.032 * S, 0);
    bolster.rotation.z = -0.36;
    animGroup.add(bolster);
    for (const sz of [-1, 1]) {
        makeStrutBetween(`headrest_bracket_${sz > 0 ? 'f' : 'b'}`, [bolsterX - 0.035 * S, L.tubTopY - 0.02 * S, sz * L.innerD * 0.22], [bolsterX + 0.01 * S, L.tubTopY + 0.03 * S, sz * L.innerD * 0.22], 0.012 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
    }

    const grabY = L.tubTopY - 0.06 * S;
    const grabZ = L.tubD * 0.5 + 0.038 * S;
    const grabX0 = L.basinX - L.basinW * 0.34;
    const grabX1 = L.basinX + L.basinW * 0.22;
    makeStrutBetween('grab_rail_front', [grabX0, grabY, grabZ], [grabX1, grabY, grabZ], 0.014 * S, matMetal, { parent: animGroup, embed: 0.005 * S });
    for (const [idx, gx] of [grabX0 + 0.02 * S, grabX1 - 0.02 * S].entries()) {
        makeStrutBetween(`grab_rail_standoff_${idx}`, [gx, grabY, L.tubD * 0.5 - 0.015 * S], [gx, grabY, grabZ], 0.012 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    }

    const drawerBezel = makeMesh('front_drawer_bezel', makeRecessedPanel(L.drawerW + 0.06 * S, L.drawerH + 0.05 * S, 0.05 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }), matTrim);
    drawerBezel.position.set(L.basinX, L.drawerY, L.tubD * 0.5 - 0.012 * S);
    animGroup.add(drawerBezel);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cryo_pivot', animGroup, [L.basinX, L.drawerY, L.tubD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cryo_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('drawer_cryo_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matShell));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('drawer_cryo_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matShell);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerHandle = makeMesh('drawer_cryo_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matMetal);
    drawerHandle.position.set(0, 0.012 * S, 0.028 * S);
    const drawerLed = makeMesh('drawer_cryo_led', makeRoundedBox(0.10 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6), matGlow, false);
    drawerLed.position.set(0, -0.028 * S, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle, drawerLed);

    const vialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.075 * S], [0.012 * S, 0.088 * S], [0, 0.088 * S]], 10);
    for (const [vi, vx] of [-0.08 * S, 0, 0.08 * S].entries()) {
        const vial = makeMesh(`cryo_vial_${vi}`, vialGeo, matGlow, false);
        vial.rotation.x = Math.PI * 0.5;
        vial.position.set(vx, -0.018 * S, -L.drawerD * 0.52);
        drawerOff.add(vial);
    }
    vialGeo.dispose();

    const chillerHousing = markNamedPart(makeMesh(
        'chiller_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chillerW, L.chillerH - L.footH + 0.01 * S, L.tubD - 0.03 * S, 0.026 * S, 2, L.smooth)),
        matShell
    ));
    chillerHousing.position.set(L.chillerX, L.footH + (L.chillerH - L.footH) * 0.5 - 0.005 * S, 0);
    animGroup.add(chillerHousing);

    const chillerDeckCap = makeMesh('chiller_top_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.chillerW + 0.016 * S, 0.036 * S, L.tubD - 0.01 * S, 0.012 * S, 2, 2.5)), matTrim);
    chillerDeckCap.position.set(L.chillerX, L.chillerH - 0.018 * S, 0);
    animGroup.add(chillerDeckCap);

    const consolePlate = makeMesh('front_console_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.chillerW * 0.78, 0.17 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matTrim);
    mountOnBounds(consolePlate, chillerHousing, '+z', -0.008 * S, [0, 0.15 * S, 0], animGroup);
    mountSurfaceDecal('decal_front_console_ui', consolePlate, matConsoleDecal, [L.chillerW * 0.70, 0.135 * S], { face: '+z', surfaceOffset: 0.0045 });

    const chillerVentF = makeMesh('chiller_vent_front', makeRecessedPanel(L.chillerW * 0.74, 0.24 * S, 0.04 * S, 0.020 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
    chillerVentF.position.set(L.chillerX, L.footH + 0.19 * S, (L.tubD - 0.03 * S) * 0.5 - 0.006 * S);
    animGroup.add(chillerVentF);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`chiller_louver_f_${i}`, makeRoundedBox(L.chillerW * 0.62, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5), matMetal);
        slat.position.set(L.chillerX, L.footH + 0.13 * S + i * 0.058 * S, (L.tubD - 0.03 * S) * 0.5 + 0.006 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }

    const chillerVentB = makeMesh('chiller_vent_back', makeRecessedPanel(L.chillerW * 0.74, 0.34 * S, 0.04 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
    chillerVentB.position.set(L.chillerX, L.footH + 0.30 * S, -(L.tubD - 0.03 * S) * 0.5 + 0.006 * S);
    animGroup.add(chillerVentB);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`chiller_fin_b_${i}`, makeRoundedBox(L.chillerW * 0.62, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5), matMetal);
        fin.position.set(L.chillerX, L.footH + 0.18 * S + i * 0.072 * S, -(L.tubD - 0.03 * S) * 0.5 - 0.006 * S);
        animGroup.add(fin);
    }

    const gaugeGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.062 * S, 0.024 * S], [0.054 * S, 0.034 * S], [0, 0.034 * S]], 16);
    const gaugeBody = makeMesh('chiller_pressure_gauge', gaugeGeo, matBrass);
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(L.chillerX, L.chillerH - 0.01 * S, (L.tubD - 0.03 * S) * 0.5 + 0.002 * S);
    animGroup.add(gaugeBody);
    mountSurfaceDecal('decal_gauge_face', gaugeBody, matGaugeDecal, [0.095 * S, 0.095 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });
    gaugeGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.078 * S, 0.03 * S], [0.078 * S, 0.34 * S],
        [0.056 * S, 0.40 * S], [0.026 * S, 0.42 * S], [0.026 * S, 0.46 * S], [0, 0.46 * S]
    ], 14);
    const valveGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0, 0.016 * S]], 10);
    for (const [ti, tz] of [-0.17 * S, 0.17 * S].entries()) {
        const tx = L.chillerX + L.chillerW * 0.5 + 0.068 * S;
        const tank = markNamedPart(makeMesh(`cryo_canister_${ti}`, tankGeo, matMetal));
        tank.position.set(tx, L.footH + 0.09 * S, tz);
        const valve = makeMesh(`cryo_valve_${ti}`, valveGeo, matBrass);
        valve.position.set(tx, L.footH + 0.55 * S, tz);
        const strap = makeMesh(`cryo_tank_strap_${ti}`, makeRoundedBox(0.16 * S, 0.028 * S, 0.17 * S, 0.008 * S, 1, 2.5), matTrim);
        strap.position.set(tx - 0.04 * S, L.footH + 0.28 * S, tz);
        animGroup.add(tank, valve, strap);
    }
    tankGeo.dispose(); valveGeo.dispose();

    for (const [hi, hz] of [-0.16 * S, 0.16 * S].entries()) {
        const hosePts = [
            [L.chillerX - L.chillerW * 0.25, L.chillerH - 0.02 * S, hz],
            [L.chillerX - L.chillerW * 0.48, L.chillerH + 0.08 * S, hz],
            [L.basinX + L.basinW * 0.5 - 0.02 * S, L.tubTopY + 0.04 * S, hz],
            [L.basinX + L.basinW * 0.5 - 0.05 * S, L.tubTopY - 0.05 * S, hz]
        ];
        const hose = makeMesh(`coolant_hose_${hi}`, makeTaperedTube(hosePts, 0.024 * S, 12, 10), matTrim);
        animGroup.add(hose);
    }

    const rearPanel = markNamedPart(makeMesh(
        'rear_service_panel',
        makeRecessedPanel(L.basinW * 0.72, L.basinH * 0.66, 0.045 * S, 0.026 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearPanel.position.set(L.basinX, L.footH + L.plinthH + L.basinH * 0.46, -L.tubD * 0.5 + 0.008 * S);
    animGroup.add(rearPanel);

    const rearPowerBox = makeMesh('rear_power_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.09 * S, 0.014 * S, 2, 2.5)), matMetal);
    rearPowerBox.position.set(L.basinX - L.basinW * 0.26, L.footH + 0.09 * S, -L.tubD * 0.5 - 0.032 * S);
    animGroup.add(rearPowerBox);

    makeStrutBetween(
        'rear_coolant_manifold',
        [L.basinX - L.basinW * 0.24, L.footH + 0.12 * S, -L.tubD * 0.5 - 0.042 * S],
        [L.chillerX, L.footH + 0.12 * S, -L.tubD * 0.5 - 0.042 * S],
        0.020 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
    );
    const rearWarnLed = makeMesh('rear_status_led', makeRoundedBox(0.09 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6), matWarn, false);
    rearWarnLed.position.set(L.basinX - L.basinW * 0.26, L.footH + 0.135 * S, -L.tubD * 0.5 - 0.074 * S);
    animGroup.add(rearWarnLed);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.basinX, L.tubTopY + 0.016 * S, L.lidHingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-L.lidMaxDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenRad = -openAmount * (L.lidMaxDeg * Math.PI / 180);
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [lidOpenRad, 0, 0] });

    const hingeGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.09 * S], [0, 0.09 * S]], 10);
    for (const [hi, hx] of [-L.lidW * 0.34, L.lidW * 0.34].entries()) {
        const knuck = makeMesh(`lid_hinge_knuckle_${hi}`, hingeGeo, matMetal);
        knuck.rotation.z = Math.PI * 0.5;
        knuck.position.set(hx + 0.045 * S, 0, 0);
        lidOff.add(knuck);
    }
    hingeGeo.dispose();

    const lidFrameRear = makeMesh('lid_frame_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, 0.036 * S, 0.042 * S, 0.010 * S, 2, 2.5)), matTrim);
    lidFrameRear.position.set(0, 0.014 * S, 0.018 * S);
    const lidFrameFront = makeMesh('lid_frame_front', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, 0.038 * S, 0.046 * S, 0.010 * S, 2, 2.5)), matTrim);
    lidFrameFront.position.set(0, 0.014 * S, L.lidD - 0.020 * S);
    lidOff.add(lidFrameRear, lidFrameFront);

    for (const sgn of [-1, 1]) {
        const ribPts = [
            [sgn * (L.lidW * 0.5 - 0.022 * S), 0.014 * S, 0.018 * S],
            [sgn * (L.lidW * 0.5 - 0.022 * S), L.lidArchH, L.lidD * 0.35],
            [sgn * (L.lidW * 0.5 - 0.022 * S), L.lidArchH, L.lidD * 0.65],
            [sgn * (L.lidW * 0.5 - 0.022 * S), 0.014 * S, L.lidD - 0.020 * S]
        ];
        const rib = makeMesh(`lid_arch_rib_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(ribPts, 0.020 * S, 12, 10), matMetal);
        lidOff.add(rib);
    }

    const lidGlassGeo = makeCurvedPatch(L.lidW - 0.05 * S, L.lidD - 0.05 * S, 0.016 * S, 0.0, 0.42, { segX: 10, segY: 12 });
    const lidGlass = markNamedPart(makeMesh('lid_cryo_glass', lidGlassGeo, matHoodGlass, false));
    lidGlass.rotation.x = Math.PI * 0.5;
    lidGlass.position.set(0, L.lidArchH * 0.86, L.lidD * 0.5);
    const lidLatch = makeMesh('lid_latch_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.6)), matMetal);
    lidLatch.position.set(0, 0.018 * S, L.lidD + 0.012 * S);
    const lidLed = makeMesh('lid_status_led', makeRoundedBox(L.lidW * 0.42, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.6), matGlow, false);
    lidLed.position.set(0, 0.032 * S, L.lidD - 0.018 * S);
    lidOff.add(lidGlass, lidLatch, lidLed);

    if (hasNeuralRig) {
        const mastX = L.chillerX + 0.02 * S;
        const mastZ = -L.tubD * 0.24;
        const mastTopY = L.chillerH + 0.64 * S;

        const mastBase = makeMesh('neural_mast_base', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.05 * S, 0.16 * S, 0.012 * S, 2, 2.5)), matTrim);
        mastBase.position.set(mastX, L.chillerH + 0.015 * S, mastZ);
        animGroup.add(mastBase);

        makeStrutBetween('neural_mast_post', [mastX, L.chillerH + 0.02 * S, mastZ], [mastX, mastTopY, mastZ], 0.026 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('neural_mast_gusset', [mastX - 0.08 * S, L.chillerH + 0.02 * S, mastZ], [mastX, L.chillerH + 0.24 * S, mastZ], 0.015 * S, matTrim, { parent: animGroup, embed: 0.015 * S });

        const elbowPos = [mastX - 0.42 * S, mastTopY + 0.06 * S, mastZ + 0.14 * S];
        makeStrutBetween('neural_boom_upper', [mastX, mastTopY - 0.02 * S, mastZ], elbowPos, 0.020 * S, matMetal, { parent: animGroup, embed: 0.015 * S });

        const jointCollar = makeMesh('neural_boom_collar', new THREE.SphereGeometry(0.036 * S, 10, 8), matBrass);
        jointCollar.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        animGroup.add(jointCollar);

        const hudPos = [elbowPos[0] - 0.16 * S, elbowPos[1] - 0.10 * S, elbowPos[2] + 0.12 * S];
        makeStrutBetween('neural_boom_drop', elbowPos, hudPos, 0.016 * S, matTrim, { parent: animGroup, embed: 0.015 * S });

        const monitorBox = markNamedPart(makeMesh(
            'neural_monitor_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.044 * S, 0.014 * S, 2, 2.5)),
            matTrim
        ));
        monitorBox.position.set(hudPos[0], hudPos[1], hudPos[2]);
        monitorBox.rotation.set(0.14, 0.22, 0);
        animGroup.add(monitorBox);
        mountSurfaceDecal('decal_neural_hud_screen', monitorBox, matHudDecal, [0.41 * S, 0.21 * S], { face: '+z', surfaceOffset: 0.0045 });

        const cableOffsets = [-0.08 * S, 0.08 * S];
        for (const [ci, cz] of cableOffsets.entries()) {
            const cPts = [
                [elbowPos[0] - 0.05 * S, elbowPos[1] - 0.02 * S, elbowPos[2] + cz * 0.4],
                [L.basinX - 0.10 * S, mastTopY - 0.18 * S, mastZ + 0.18 * S + cz],
                [bolsterX + 0.16 * S, L.tubTopY + 0.22 * S, cz * 1.4],
                [bolsterX + 0.02 * S, L.tubTopY + 0.06 * S, cz * 1.6]
            ];
            const cable = makeMesh(`neural_link_cable_${ci}`, makeTaperedTube(cPts, 0.013 * S, 14, 8), matTrim);
            const plug = makeMesh(`neural_jack_plug_${ci}`, makeRoundedBox(0.048 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.6), matBrass);
            plug.position.set(bolsterX + 0.02 * S, L.tubTopY + 0.06 * S, cz * 1.6);
            animGroup.add(cable, plug);
        }
    }

    addSocket('seat_point', animGroup, [L.basinX - 0.08 * S, 0.42 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['character_driver', 'character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [L.chillerX, L.chillerH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, L.lidArchH + 0.02 * S, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthMesh, basinMesh, chillerHousing], { name: 'col_tub_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_cryo_lid', type: 'box', parentNode: lidOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}