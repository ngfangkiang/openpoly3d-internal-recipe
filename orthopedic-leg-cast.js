// Asset: orthopedic_leg_cast | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized orthopedic plaster/fiberglass leg cast with cotton stockinette cuffs,
// spiral & figure-8 bandage wraps, optional rocker walking sole, Velcro straps, doodles decal, and clinic sensor clip.

export const meta = {
    id: 'orthopedic_leg_cast',
    name: 'Orthopedic Leg Cast',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_prop', 'orthopedic_support', 'surface_placement'],
    sceneTags: ['leg_cast', 'orthopedic', 'plaster', 'medical', 'hospital', 'clinic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_plaster', options: ['classic_plaster', 'clinic_sky', 'coral_fiberglass', 'ranger_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        castHeight: { type: 'number', group: 'proportion', default: 0.52, min: 0.42, max: 0.66, step: 0.06 },
        hasWalkingSole: { type: 'boolean', group: 'structure', default: true },
        strapCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Walking Cast', values: { colorway: 'classic_plaster', accentColor: '', castHeight: 0.52, hasWalkingSole: true, strapCount: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Plaster Short Cast', values: { colorway: 'classic_plaster', accentColor: '', castHeight: 0.42, hasWalkingSole: false, strapCount: 0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Clinic Walker Cast', values: { colorway: 'clinic_sky', accentColor: '', castHeight: 0.66, hasWalkingSole: true, strapCount: 3, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Sensor Cast', values: { colorway: 'clinic_sky', accentColor: '#00E5FF', castHeight: 0.48, hasWalkingSole: true, strapCount: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Resting Cast', values: { colorway: 'coral_fiberglass', accentColor: '#3CE8B5', castHeight: 0.60, hasWalkingSole: false, strapCount: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forearm_crutch_pair', 'clinic_wheelchair', 'medical_iv_stand', 'hospital_exam_bed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeRecessedPanel, makeSmoothBlob, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_plaster', 'clinic_sky', 'coral_fiberglass', 'ranger_green'], 'classic_plaster');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const castHeight = clamp(options.castHeight, 0.42, 0.66, 0.52);
    const hasWalkingSole = options.hasWalkingSole !== undefined ? Boolean(options.hasWalkingSole) : true;
    const strapCount = clampInt(options.strapCount, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, castHeight, hasWalkingSole, strapCount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_plaster: { plaster: '#F0ECE3', wrapAlt: '#E6E0D3', cotton: '#FFF7EA', strap: '#2F6FD6', strapTab: '#C93B4B', sole: '#343A44', metal: '#B8C4D0', glow: '#00E5FF', inkA: '#2F6FD6', inkB: '#C93B4B' },
        clinic_sky: { plaster: '#5298DE', wrapAlt: '#4385C9', cotton: '#F7FAFC', strap: '#263B5E', strapTab: '#FF9E2C', sole: '#383F49', metal: '#C2CDD8', glow: '#FF9E2C', inkA: '#FFF6E5', inkB: '#FFD166' },
        coral_fiberglass: { plaster: '#E26D73', wrapAlt: '#D15C63', cotton: '#FFF6E5', strap: '#3E3654', strapTab: '#3CE8B5', sole: '#363B44', metal: '#D4A24C', glow: '#3CE8B5', inkA: '#FFF6E5', inkB: '#FFE066' },
        ranger_green: { plaster: '#3E8E5E', wrapAlt: '#337B50', cotton: '#FFF6E5', strap: '#2D3540', strapTab: '#FF9E2C', sole: '#2C3038', metal: '#B8C4D0', glow: '#FF9E2C', inkA: '#FFF6E5', inkB: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_plaster;
    const glowHex = resolveHex(accentColor, pal.glow);

    const soleH = hasWalkingSole ? 0.036 * S : 0.008 * S;
    const L = strictLayout({
        S,
        soleH,
        castH: castHeight * S + soleH,
        shaftBotY: soleH + 0.075 * S,
        shaftTopY: castHeight * S + soleH,
        rAnkleX: 0.056 * S,
        rAnkleZ: 0.064 * S,
        rCalfX: 0.074 * S,
        rCalfZ: 0.084 * S,
        rTopX: 0.072 * S,
        rTopZ: 0.078 * S,
        calfBulgeZ: -0.016 * S,
        topZ: -0.006 * S,
        heelZ: -0.072 * S,
        toeZ: 0.198 * S,
        footY: soleH + 0.052 * S,
        footRx: 0.066 * S,
        footRy: 0.052 * S,
        toeRx: 0.056 * S,
        toeRy: 0.038 * S,
        cavityDarkY: castHeight * S + soleH - 0.018 * S,
        strapCount,
        hasWalkingSole: hasWalkingSole ? 1 : 0
    });

    const matPlaster = makeMat('mat_cast_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.45,
        weathering: roleProfile.weatheringPreset
    });
    const matWrapAlt = makeMat('mat_cast_wrap_alt', 'primary_surface', {
        color: pal.wrapAlt, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.52
    });
    const matCotton = makeMat('mat_cast_cotton', 'cloth_accent', {
        color: pal.cotton, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
    });
    const matCavity = makeMat('mat_cast_cavity', 'secondary_trim', {
        color: '#2A2D35', roughness: 0.92, metalness: 0.0
    });
    const matSole = makeMat('mat_cast_sole', 'secondary_trim', {
        color: pal.sole, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.50
    });
    const matStrap = makeMat('mat_cast_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'cloth', normalScale: 0.40
    });
    const matStrapTab = makeMat('mat_cast_strap_tab', 'cloth_accent', {
        color: pal.strapTab, roughness: 0.66, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.35
    });
    const matMetal = makeMat('mat_cast_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSensorBody = makeMat('mat_sensor_body', 'secondary_trim', {
        color: '#EDF2F7', roughness: 0.36, metalness: 0.08
    });
    const matSensorGlass = makeMat('mat_sensor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matSensorGlow = makeMat('mat_sensor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalSignatures = makeCanvasDecal('decal_cast_signatures', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.22);
        ctx.rotate(-0.14);
        ctx.font = 'bold 46px "Comic Sans MS", sans-serif';
        ctx.fillStyle = pal.inkA;
        ctx.textAlign = 'center';
        ctx.fillText('GET WELL!', 0, 0, w * 0.78);
        ctx.restore();

        ctx.save();
        ctx.translate(w * 0.52, h * 0.44);
        ctx.rotate(0.10);
        ctx.font = 'bold 34px "Comic Sans MS", sans-serif';
        ctx.fillStyle = pal.inkB;
        ctx.textAlign = 'center';
        ctx.fillText('SOON! - SAM', 0, 0, w * 0.74);
        ctx.restore();

        ctx.strokeStyle = pal.inkA;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.68, 36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.inkA;
        ctx.beginPath();
        ctx.arc(w * 0.25, h * 0.65, 5, 0, Math.PI * 2);
        ctx.arc(w * 0.31, h * 0.65, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.69, 18, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        ctx.fillStyle = pal.inkB;
        ctx.beginPath();
        const hx = w * 0.72, hy = h * 0.68;
        ctx.moveTo(hx, hy + 26);
        ctx.bezierCurveTo(hx - 40, hy - 8, hx - 26, hy - 40, hx, hy - 14);
        ctx.bezierCurveTo(hx + 26, hy - 40, hx + 40, hy - 8, hx, hy + 26);
        ctx.fill();

        ctx.save();
        ctx.translate(w * 0.50, h * 0.88);
        ctx.rotate(-0.08);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillStyle = '#3B8C5A';
        ctx.textAlign = 'center';
        ctx.fillText('DR. K + ALEX', 0, 0, w * 0.76);
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.0, alphaTest: 0.12 });

    const decalSideDoodle = makeCanvasDecal('decal_cast_side_doodle', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.inkB;
        ctx.lineWidth = 10;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI / 2;
            const rad = i % 2 === 0 ? 58 : 26;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.34 + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.save();
        ctx.translate(w * 0.5, h * 0.72);
        ctx.rotate(0.12);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = pal.inkA;
        ctx.textAlign = 'center';
        ctx.fillText('STAY STRONG', 0, 0, w * 0.82);
        ctx.restore();
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, alphaTest: 0.12 });

    const decalSensorUI = makeCanvasDecal('decal_sensor_screen', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('36.6 C', w * 0.5, h * 0.48, w * 0.78);
        ctx.fillStyle = '#A8D8EA';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HEAL OK', w * 0.5, h * 0.78, w * 0.78);
    }, {
        width: 256, height: 192, roughness: 0.18, metalness: 0.05, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_plaster;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cast_plaster) matByName.mat_cast_plaster.color.set(p.plaster);
        if (matByName.mat_cast_wrap_alt) matByName.mat_cast_wrap_alt.color.set(p.wrapAlt);
        if (matByName.mat_cast_cotton) matByName.mat_cast_cotton.color.set(p.cotton);
        if (matByName.mat_cast_strap) matByName.mat_cast_strap.color.set(p.strap);
        if (matByName.mat_cast_strap_tab) matByName.mat_cast_strap_tab.color.set(p.strapTab);
        if (matByName.mat_cast_sole) matByName.mat_cast_sole.color.set(p.sole);
        if (matByName.mat_cast_metal) matByName.mat_cast_metal.color.set(p.metal);
        if (matByName.mat_sensor_glow) {
            matByName.mat_sensor_glow.color.set(g);
            setDayEmissive(matByName.mat_sensor_glow, g, 0.22);
            setNightEmissive(matByName.mat_sensor_glow, g, 1.45);
        }
        if (matByName.decal_sensor_screen) {
            setDayEmissive(matByName.decal_sensor_screen, g, 0.18);
            setNightEmissive(matByName.decal_sensor_screen, g, 0.85);
        }
    });

    const shaftSpan = L.shaftTopY - L.shaftBotY;
    const evalShaftZ = (u) => {
        const calfBump = Math.sin(u * Math.PI) * L.calfBulgeZ;
        return calfBump + u * L.topZ;
    };
    const evalShaftRx = (u) => L.rAnkleX + (L.rCalfX - L.rAnkleX) * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.62) + (L.rTopX - L.rCalfX) * Math.max(0, (u - 0.72) / 0.28);
    const evalShaftRz = (u) => L.rAnkleZ + (L.rCalfZ - L.rAnkleZ) * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.62) + (L.rTopZ - L.rCalfZ) * Math.max(0, (u - 0.72) / 0.28);

    // 1. PRIMARY SHELL: Calf shaft, ankle bridge, heel cup, forefoot loft
    const shaftPts = [];
    const shaftStations = [];
    for (let i = 0; i <= 6; i++) {
        const u = i / 6;
        shaftPts.push([0, L.shaftBotY + shaftSpan * u, evalShaftZ(u)]);
        shaftStations.push({ t: u, profile: 'circle', scaleX: evalShaftRx(u), scaleY: evalShaftRz(u) });
    }
    const calfShellGeo = makeLoftSurface(shaftPts, shaftStations, {
        tubularSeg: 18, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const calfShell = markNamedPart(makeMesh('cast_calf_shell', calfShellGeo, matPlaster));
    animGroup.add(calfShell);

    const footPts = [
        [0, L.footY + 0.004 * S, L.heelZ],
        [0, L.footY + 0.008 * S, 0.0],
        [0, L.footY + 0.002 * S, 0.075 * S],
        [0, L.footY - 0.006 * S, 0.145 * S],
        [0, L.footY - 0.010 * S, L.toeZ]
    ];
    const footStations = [
        { t: 0.0, profile: 'circle', scaleX: L.rAnkleX * 0.96, scaleY: L.footRy * 0.92 },
        { t: 0.28, profile: 'circle', scaleX: L.footRx * 1.02, scaleY: L.footRy * 1.16 },
        { t: 0.56, profile: 'circle', scaleX: L.footRx * 1.04, scaleY: L.footRy * 0.98 },
        { t: 0.82, profile: 'circle', scaleX: L.footRx * 0.98, scaleY: L.toeRy * 1.12 },
        { t: 1.0, profile: 'circle', scaleX: L.toeRx, scaleY: L.toeRy }
    ];
    const footShellGeo = makeLoftSurface(footPts, footStations, {
        tubularSeg: 16, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const footShell = markNamedPart(makeMesh('cast_foot_shell', footShellGeo, matPlaster));
    animGroup.add(footShell);

    const heelCupGeo = makeSmoothBlob(0.064 * S, { wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.2, scaleX: 0.94, scaleY: 0.96, scaleZ: 1.08, seed: 19 });
    const heelCup = markNamedPart(makeMesh('cast_heel_shell', heelCupGeo, matPlaster));
    heelCup.position.set(0, L.footY + 0.012 * S, L.heelZ + 0.036 * S);
    animGroup.add(heelCup);

    const ankleBridgeGeo = makeSmoothBlob(0.068 * S, { wSeg: 14, hSeg: 10, amp: 0.025, freq: 2.0, scaleX: 0.94, scaleY: 1.12, scaleZ: 1.15, seed: 31 });
    const ankleBridge = makeMesh('cast_ankle_bridge', ankleBridgeGeo, matPlaster);
    ankleBridge.position.set(0, L.shaftBotY + 0.012 * S, 0.024 * S);
    animGroup.add(ankleBridge);

    // Recessed dark cavities (top calf opening + open-toe front opening)
    const topCavityGeo = makeLatheProfile([
        [0, 0], [L.rTopX * 0.78, 0], [L.rTopX * 0.80, 0.022 * S], [0, 0.022 * S]
    ], 16, [1, 1, L.rTopZ / L.rTopX]);
    const topCavity = markNamedPart(makeMesh('cast_top_cavity', topCavityGeo, matCavity));
    topCavity.position.set(0, L.shaftTopY - 0.014 * S, L.topZ);
    animGroup.add(topCavity);

    const toeCavityGeo = makeLatheProfile([
        [0, 0], [L.toeRx * 0.76, 0], [L.toeRx * 0.78, 0.018 * S], [0, 0.018 * S]
    ], 14, [1, 1, L.toeRy / L.toeRx]);
    const toeCavity = markNamedPart(makeMesh('cast_toe_cavity', toeCavityGeo, matCavity));
    toeCavity.rotation.x = Math.PI * 0.5;
    toeCavity.position.set(0, L.footY - 0.010 * S, L.toeZ - 0.008 * S);
    animGroup.add(toeCavity);

    // 2. SOFT COTTON STOCKINETTE CUFFS (Top rim & open-toe rim)
    const topCuffPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        topCuffPts.push([Math.cos(a) * (L.rTopX + 0.004 * S), L.shaftTopY + 0.008 * S, L.topZ + Math.sin(a) * (L.rTopZ + 0.004 * S)]);
    }
    const topCuff = markNamedPart(makeMesh('cast_stockinette_top', makeTaperedTube(topCuffPts, 0.018 * S, 24, 10, { closed: true }), matCotton));
    animGroup.add(topCuff);

    const topInnerPts = [];
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        topInnerPts.push([Math.cos(a) * (L.rTopX * 0.84), L.shaftTopY + 0.016 * S, L.topZ + Math.sin(a) * (L.rTopZ * 0.84)]);
    }
    const topInner = makeMesh('cast_stockinette_top_inner', makeTaperedTube(topInnerPts, 0.012 * S, 20, 8, { closed: true }), matCotton);
    animGroup.add(topInner);

    const toeCuffPts = [];
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        toeCuffPts.push([Math.cos(a) * (L.toeRx + 0.003 * S), L.footY - 0.010 * S + Math.sin(a) * (L.toeRy + 0.003 * S), L.toeZ + 0.002 * S]);
    }
    const toeCuff = markNamedPart(makeMesh('cast_stockinette_toe', makeTaperedTube(toeCuffPts, 0.013 * S, 20, 8, { closed: true }), matCotton));
    animGroup.add(toeCuff);

    // Lower protective toe bumper lip under the open-toe rim
    const toeGuardPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = Math.PI + (i / 10) * Math.PI;
        toeGuardPts.push([Math.cos(a) * (L.toeRx + 0.009 * S), L.footY - 0.012 * S + Math.sin(a) * (L.toeRy + 0.007 * S), L.toeZ + 0.014 * S]);
    }
    const toeGuard = makeMesh('cast_toe_guard', makeTaperedTube(toeGuardPts, 0.010 * S, 12, 8, { profile: 'd_trim' }), matWrapAlt);
    animGroup.add(toeGuard);

    // 3. SPIRAL & FIGURE-8 PLASTER BANDAGE WRAPS + BACK DETAILING
    const evalWrapRadius = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.shaftBotY) / shaftSpan));
        return (evalShaftRx(u) + evalShaftRz(u)) * 0.5 + 0.004 * S;
    };
    const spiralMainGeo = wrapRibbonOnSurface(evalWrapRadius, L.shaftBotY + 0.02 * S, L.shaftTopY - 0.03 * S, {
        turns: 3.5, samples: 44, thickness: 0.008 * S, width: 0.052 * S, embed: 0.002 * S, startDeg: 15, profile: 'strap'
    });
    const spiralMain = markNamedPart(makeMesh('cast_spiral_wrap_main', spiralMainGeo, matWrapAlt));
    spiralMain.position.set(0, 0, L.calfBulgeZ * 0.45);
    animGroup.add(spiralMain);

    const spiralUpperGeo = wrapRibbonOnSurface(evalWrapRadius, L.shaftBotY + shaftSpan * 0.45, L.shaftTopY - 0.02 * S, {
        turns: 1.8, samples: 28, thickness: 0.007 * S, width: 0.044 * S, embed: 0.001 * S, startDeg: 165, profile: 'strap'
    });
    const spiralUpper = makeMesh('cast_spiral_wrap_upper', spiralUpperGeo, matPlaster);
    spiralUpper.position.set(0, 0, L.calfBulgeZ * 0.55);
    animGroup.add(spiralUpper);

    // Figure-8 ankle wraps crossing instep & heel
    const fig8PtsA = [
        [L.rAnkleX + 0.005 * S, L.shaftBotY + 0.05 * S, -0.01 * S],
        [0.01 * S, L.footY + 0.048 * S, 0.068 * S],
        [-L.footRx - 0.005 * S, L.footY - 0.006 * S, 0.055 * S],
        [0, L.footY - 0.038 * S, 0.025 * S],
        [L.footRx + 0.004 * S, L.footY - 0.004 * S, -0.012 * S],
        [0, L.footY + 0.030 * S, L.heelZ + 0.004 * S]
    ];
    const fig8A = makeMesh('cast_ankle_fig8_a', makeTaperedTube(fig8PtsA, 0.014 * S, 20, 8, { profile: 'strap', aspect: 0.38, closed: true }), matWrapAlt);
    const fig8PtsB = fig8PtsA.map(([x, y, z]) => [-x, y + 0.006 * S, z - 0.006 * S]);
    const fig8B = makeMesh('cast_ankle_fig8_b', makeTaperedTube(fig8PtsB, 0.014 * S, 20, 8, { profile: 'strap', aspect: 0.38, closed: true }), matWrapAlt);
    animGroup.add(fig8A, fig8B);

    // Rear Achilles reinforcement rib, back plaster seam ridge & heel patch (BACK 3/4 detail)
    const achillesPts = [];
    for (let i = 0; i <= 6; i++) {
        const u = i / 6;
        const y = L.shaftBotY + shaftSpan * (0.04 + u * 0.84);
        achillesPts.push([0, y, evalShaftZ(u) - evalShaftRz(u) - 0.003 * S]);
    }
    const achillesRib = makeMesh('cast_achilles_rib', makeTaperedTube(achillesPts, [0.016 * S, 0.018 * S, 0.014 * S], 14, 8, { profile: 'd_trim' }), matWrapAlt);
    const seamPts = achillesPts.map(([x, y, z], idx) => [x - 0.024 * S + idx * 0.004 * S, y, z + 0.008 * S]);
    const seamRidge = makeMesh('cast_seam_ridge', makeTaperedTube(seamPts, 0.008 * S, 12, 6, { profile: 'strap' }), matPlaster);
    const heelPatch = makeMesh('cast_heel_patch', makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.4), matWrapAlt);
    heelPatch.position.set(0, L.footY + 0.006 * S, L.heelZ + 0.002 * S);
    animGroup.add(achillesRib, seamRidge, heelPatch);

    // 4. OPTIONAL MOLDED RUBBER ROCKER WALKING SOLE (hasWalkingSole)
    if (hasWalkingSole) {
        const soleLen = L.toeZ - L.heelZ + 0.024 * S;
        const soleCenterZ = (L.toeZ + L.heelZ) * 0.5 + 0.004 * S;
        const rockerSole = markNamedPart(makeMesh('cast_rocker_sole', makeRoundedBox(L.footRx * 2.18, L.soleH, soleLen, 0.014 * S, 2, 2.4), matSole));
        rockerSole.position.set(0, L.soleH * 0.5, soleCenterZ);
        animGroup.add(rockerSole);

        const soleRim = makeMesh('cast_sole_rim', makeRoundedBox(L.footRx * 2.24, 0.014 * S, soleLen - 0.012 * S, 0.006 * S, 2, 2.5), matStrap);
        soleRim.position.set(0, L.soleH + 0.002 * S, soleCenterZ);
        animGroup.add(soleRim);

        const heelPad = makeMesh('cast_heel_pad', makeRoundedBox(L.footRx * 1.92, 0.016 * S, 0.082 * S, 0.006 * S, 1, 2.5), matSole);
        heelPad.position.set(0, 0.008 * S, L.heelZ + 0.036 * S);
        animGroup.add(heelPad);

        for (let i = 0; i < 4; i++) {
            const tz = L.heelZ + 0.088 * S + i * 0.052 * S;
            const tread = makeMesh(`cast_sole_tread_${i + 1}`, makeRoundedBox(L.footRx * 1.88, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.6), matSole);
            tread.position.set(0, 0.005 * S, tz);
            animGroup.add(tread);
        }
    }

    // 5. OPTIONAL VELCRO COMPRESSION STRAPS & METALLIC D-RING BUCKLES (strapCount)
    for (let i = 0; i < strapCount; i++) {
        const u = strapCount === 1 ? 0.52 : 0.22 + (i / (strapCount - 1)) * 0.58;
        const sy = L.shaftBotY + shaftSpan * u;
        const sz = evalShaftZ(u);
        const rx = evalShaftRx(u) + 0.009 * S;
        const rz = evalShaftRz(u) + 0.009 * S;
        const strapPts = [];
        for (let k = 0; k < 20; k++) {
            const a = (k / 20) * Math.PI * 2;
            strapPts.push([Math.cos(a) * rx, sy, sz + Math.sin(a) * rz]);
        }
        const strapMesh = markNamedPart(makeMesh(`cast_strap_${i + 1}`, makeTaperedTube(strapPts, 0.015 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.34 }), matStrap));
        animGroup.add(strapMesh);

        // Metallic D-ring buckle on outer lateral side (+X)
        const buckle = makeMesh(`cast_buckle_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.030 * S, 0.005 * S, 2, 2.5)), matMetal);
        buckle.position.set(rx + 0.004 * S, sy, sz + 0.016 * S);
        animGroup.add(buckle);

        // Contrasting Velcro pull-tab folded forward from D-ring
        const pullTab = makeMesh(`cast_strap_tab_${i + 1}`, makeRoundedBox(0.012 * S, 0.026 * S, 0.036 * S, 0.004 * S, 1, 2.5), matStrapTab);
        pullTab.position.set(rx + 0.006 * S, sy, sz + 0.038 * S);
        pullTab.rotation.y = -0.22;
        animGroup.add(pullTab);

        // Rear strap guide loop on -Z
        const rearGuide = makeMesh(`cast_strap_guide_${i + 1}`, makeRoundedBox(0.028 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
        rearGuide.position.set(0, sy, sz - rz - 0.002 * S);
        animGroup.add(rearGuide);
    }

    // 6. CLINIC SMART RECOVERY SENSOR CLIP (Upper lateral cuff + localized night emissive)
    const sensorU = 0.84;
    const sensorY = L.shaftBotY + shaftSpan * sensorU;
    const sensorZ = evalShaftZ(sensorU) + 0.008 * S;
    const sensorX = evalShaftRx(sensorU) + 0.014 * S;

    const sensorHousing = markNamedPart(makeMesh('cast_sensor_housing', makeRecessedPanel(0.022 * S, 0.068 * S, 0.052 * S, 0.007 * S, 0.006 * S, 0.005 * S, { upAxis: '+x' }), matSensorBody));
    sensorHousing.position.set(sensorX, sensorY, sensorZ);
    const sensorClip = makeMesh('cast_sensor_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matMetal);
    sensorClip.position.set(sensorX - 0.014 * S, sensorY + 0.018 * S, sensorZ);
    const sensorBezel = makeMesh('cast_sensor_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.056 * S, 0.042 * S, 0.004 * S, 1, 2.5)), matMetal);
    sensorBezel.position.set(sensorX + 0.009 * S, sensorY, sensorZ);
    const sensorGlass = makeMesh('cast_sensor_screen', makeRoundedBox(0.004 * S, 0.044 * S, 0.032 * S, 0.002 * S, 1, 2.6), matSensorGlass, false);
    sensorGlass.position.set(sensorX + 0.013 * S, sensorY, sensorZ);
    const sensorLed = markNamedPart(makeMesh('cast_sensor_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matSensorGlow, false));
    sensorLed.position.set(sensorX + 0.012 * S, sensorY + 0.026 * S, sensorZ + 0.014 * S);
    animGroup.add(sensorHousing, sensorClip, sensorBezel, sensorGlass, sensorLed);

    mountSurfaceDecal('cast_decal_sensor_ui', sensorHousing, decalSensorUI, [0.030 * S, 0.040 * S], {
        face: '+x', surfaceOffset: 0.0025 * S, insideRecess: true, recessDepth: 0.004 * S
    });

    // 7. HANDWRITTEN "GET WELL!" SIGNATURES & SIDE DOODLES DECALS
    mountSurfaceDecal('cast_decal_signatures', calfShell, decalSignatures, [0.105 * S, 0.145 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('cast_decal_side_doodle', calfShell, decalSideDoodle, [0.088 * S, 0.088 * S], {
        face: '-x', offsetUV: [0, 0.01 * S], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 8. SOCKETS & ANALYTICAL COLLIDERS
    addSocket('top_stack', animGroup, [0, L.shaftTopY + 0.016 * S, L.topZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.cavityDarkY, L.topZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([calfShell, topCuff], { name: 'col_cast_shaft', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([footShell, heelCup, toeCuff], { name: 'col_cast_foot', type: 'box', parentNode: animGroup, layer: 'prop' });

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