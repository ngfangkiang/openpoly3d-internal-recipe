// Asset: tactical_rifle_magazine | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'tactical_rifle_magazine',
    name: 'Tactical Rifle Magazine',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_reload'],
    sceneTags: ['magazine', 'rifle_mag', 'ammo', 'tactical', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_polymer', options: ['matte_polymer', 'desert_tan', 'olive_drab', 'spec_ops_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capacityProfile: { type: 'select', group: 'proportion', default: 'standard_30', options: ['compact_20', 'standard_30', 'extended_45'] },
        hasPullLoop: { type: 'boolean', group: 'structure', default: true },
        hasCouplerClamp: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard 30-Rd Polymer', values: { colorway: 'matte_polymer', accentColor: '', capacityProfile: 'standard_30', hasPullLoop: true, hasCouplerClamp: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 20-Rd Recon', values: { colorway: 'olive_drab', accentColor: '', capacityProfile: 'compact_20', hasPullLoop: false, hasCouplerClamp: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Extended 45-Rd Coupled', values: { colorway: 'desert_tan', accentColor: '', capacityProfile: 'extended_45', hasPullLoop: true, hasCouplerClamp: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Spec-Ops Night Tracer', values: { colorway: 'spec_ops_steel', accentColor: '#00E5FF', capacityProfile: 'standard_30', hasPullLoop: true, hasCouplerClamp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert 45-Rd Bare', values: { colorway: 'desert_tan', accentColor: '#FF9E2C', capacityProfile: 'extended_45', hasPullLoop: false, hasCouplerClamp: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'stylized_combat_rifle', 'tactical_med_stim', 'combat_holo_optic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_polymer', 'desert_tan', 'olive_drab', 'spec_ops_steel'], 'matte_polymer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capacityProfile = pick(options.capacityProfile, ['compact_20', 'standard_30', 'extended_45'], 'standard_30');
    const hasPullLoop = options.hasPullLoop !== undefined ? Boolean(options.hasPullLoop) : true;
    const hasCouplerClamp = options.hasCouplerClamp !== undefined ? Boolean(options.hasCouplerClamp) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, capacityProfile, hasPullLoop, hasCouplerClamp, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        matte_polymer: { body: '#3B424D', rubber: '#262B33', steel: '#525B68', follower: '#E86A2C', glow: '#FF9E2C', stencil: '#D7E0EA' },
        desert_tan: { body: '#C4A57B', rubber: '#5B4C3B', steel: '#4D535E', follower: '#D95B2B', glow: '#FF9E2C', stencil: '#3A3127' },
        olive_drab: { body: '#52634A', rubber: '#2E362B', steel: '#49515C', follower: '#E07A28', glow: '#7EE787', stencil: '#DDE6D5' },
        spec_ops_steel: { body: '#4A5564', rubber: '#232830', steel: '#7D8B9B', follower: '#2F81F7', glow: '#00E5FF', stencil: '#E6F1FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_polymer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const PROFILE_SPECS = {
        compact_20: { bodyH: 0.24, curveAmp: 0.022, ribCount: 3, winRounds: 3, label: '20 RD' },
        standard_30: { bodyH: 0.34, curveAmp: 0.048, ribCount: 5, winRounds: 4, label: '30 RD' },
        extended_45: { bodyH: 0.44, curveAmp: 0.076, ribCount: 7, winRounds: 5, label: '45 RD' }
    };
    const prof = PROFILE_SPECS[capacityProfile] || PROFILE_SPECS.standard_30;

    const L = strictLayout({
        S,
        baseH: 0.042 * S,
        bodyH: prof.bodyH * S,
        towerH: 0.072 * S,
        bodyW: 0.086 * S,
        bodyD: 0.168 * S,
        curveAmp: prof.curveAmp * S,
        ribCount: prof.ribCount,
        winRounds: prof.winRounds,
        rCasing: 0.0175 * S,
        rBullet: 0.0135 * S,
        roundLen: 0.138 * S,
        rPin: 0.0085 * S,
        rBolt: 0.0095 * S,
        totalH: (0.042 + prof.bodyH + 0.072) * S
    });

    const evalSpine = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const y = L.baseH + u * L.bodyH;
        const z = L.curveAmp * Math.pow(1 - u, 1.65) - L.curveAmp * 0.36;
        const dzdt = -1.65 * L.curveAmp * Math.pow(Math.max(0.0001, 1 - u), 0.65);
        const tiltX = Math.atan2(dzdt, L.bodyH);
        return { y, z, tiltX };
    };

    const matBody = makeMat('mat_mag_polymer', 'primary_surface', {
        color: pal.body, roughness: 0.72, metalness: 0.04,
        microKind: 'knurled_grip', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_mag_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_mag_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_mag_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_mag_copper', 'metal_hardware', {
        color: '#C87344', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matFollower = makeMat('mat_mag_follower', 'cloth_accent', {
        color: pal.follower, roughness: 0.44, metalness: 0.04
    });
    const matWindowGlass = makeMat('mat_mag_window', 'glass_clear', {
        color: '#D6ECFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matEmissive = makeMat('mat_mag_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_polymer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mag_polymer) matByName.mat_mag_polymer.color.set(p.body);
        if (matByName.mat_mag_rubber) matByName.mat_mag_rubber.color.set(p.rubber);
        if (matByName.mat_mag_steel) matByName.mat_mag_steel.color.set(p.steel);
        if (matByName.mat_mag_follower) matByName.mat_mag_follower.color.set(p.follower);
        if (matByName.mat_mag_emissive) {
            matByName.mat_mag_emissive.color.set(g);
            setDayEmissive(matByName.mat_mag_emissive, g, 0.28);
            setNightEmissive(matByName.mat_mag_emissive, g, 1.55);
        }
    });

    // 1. Primary Curved Magazine Body (Lofted Chamfered Stadium Profile)
    const hw = L.bodyW * 0.5;
    const hd = L.bodyD * 0.5;
    const ch = 0.014 * S;
    const bodySection = [
        [-hw + ch, -hd], [hw - ch, -hd], [hw, -hd + ch], [hw, hd - ch * 1.2],
        [hw - ch * 1.2, hd], [-hw + ch * 1.2, hd], [-hw, hd - ch * 1.2], [-hw, -hd + ch]
    ];
    const spinePts = [];
    const stations = [];
    for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const sp = evalSpine(t);
        spinePts.push([0, sp.y - (i === 0 ? 0.012 * S : 0), sp.z]);
        const taperD = 1.0 - 0.04 * t;
        stations.push({ t, profile: bodySection, scaleX: 1.0 - 0.03 * t, scaleY: taperD });
    }
    const bodyGeo = bakeConvexEdgeHighlight(makeLoftSurface(spinePts, stations, {
        tubularSeg: 16, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }));
    const bodyMesh = markNamedPart(makeMesh('mag_body_shell', bodyGeo, matBody));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 2. Chunky Flat-Bottomed Tactical Floorplate
    const spBot = evalSpine(0);
    const floorplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 1.22, L.baseH, L.bodyD * 1.18, 0.010 * S, 2, 2.35
    ));
    const floorplate = markNamedPart(makeMesh('mag_floorplate_base', floorplateGeo, matRubber));
    floorplate.position.set(0, L.baseH * 0.5, spBot.z + 0.004 * S);
    animGroup.add(floorplate);
    floorplateGeo.dispose();

    const floorLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 1.12, 0.014 * S, L.bodyD * 1.08, 0.005 * S, 1, 2.4
    ));
    const floorLip = makeMesh('mag_floorplate_collar', floorLipGeo, matSteel);
    floorLip.position.set(0, L.baseH + 0.004 * S, spBot.z + 0.002 * S);
    animGroup.add(floorLip);
    floorLipGeo.dispose();

    const detentGeo = new THREE.CylinderGeometry(L.rPin * 1.15, L.rPin * 1.15, 0.010 * S, 10);
    const detent = makeMesh('mag_floorplate_detent', detentGeo, matSteel);
    detent.position.set(0, 0.006 * S, spBot.z - L.bodyD * 0.18);
    animGroup.add(detent);
    detentGeo.dispose();

    // 3. Upper Insertion Tower, Over-Travel Stop & Decals
    const spTop = evalSpine(1);
    const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 0.90, L.towerH, L.bodyD * 0.90, 0.008 * S, 2, 2.4
    ));
    const towerMesh = markNamedPart(makeMesh('mag_upper_tower', towerGeo, matBody));
    towerMesh.position.set(0, spTop.y + L.towerH * 0.42, spTop.z);
    animGroup.add(towerMesh);
    towerGeo.dispose();

    const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 1.14, 0.018 * S, L.bodyD * 1.06, 0.005 * S, 1, 2.3
    ));
    const stopMesh = markNamedPart(makeMesh('mag_overtravel_stop', stopGeo, matRubber));
    stopMesh.position.set(0, spTop.y - 0.004 * S, spTop.z);
    animGroup.add(stopMesh);
    stopGeo.dispose();

    const stencilDecal = makeCanvasDecal('mat_mag_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('5.56 NATO', w * 0.5, h * 0.36, w - 64);
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText(prof.label, w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 256, roughness: 0.65, metalness: 0.05 });

    mountSurfaceDecal('mag_stencil_l', towerMesh, stencilDecal, [L.bodyD * 0.62, L.towerH * 0.66], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('mag_stencil_r', towerMesh, stencilDecal, [L.bodyD * 0.62, L.towerH * 0.66], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 4. Sculpted Steel Feed Lips, Anti-Tilt Follower & Top Brass Cartridges
    const lipBaseY = spTop.y + L.towerH * 0.88;
    const lipPts = [
        [-L.bodyD * 0.38, 0], [L.bodyD * 0.24, 0], [L.bodyD * 0.34, 0.016 * S],
        [L.bodyD * 0.16, 0.032 * S], [-L.bodyD * 0.36, 0.032 * S], [-L.bodyD * 0.42, 0.014 * S]
    ];
    const lipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lipPts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const lip = markNamedPart(makeMesh(idx === 0 ? 'mag_feed_lip_r' : 'mag_feed_lip_l', lipGeo, matSteel));
        lip.position.set(sgn * (L.bodyW * 0.36), lipBaseY, spTop.z);
        lip.rotation.z = -sgn * 0.16;
        animGroup.add(lip);
    }
    lipGeo.dispose();

    const followerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 0.62, 0.022 * S, L.bodyD * 0.72, 0.005 * S, 1, 2.2
    ));
    const follower = markNamedPart(makeMesh('mag_antitilt_follower', followerGeo, matFollower));
    follower.position.set(0, lipBaseY - 0.002 * S, spTop.z - 0.004 * S);
    animGroup.add(follower);
    followerGeo.dispose();

    const casingGeo = makeLatheProfile([
        [0, 0], [L.rCasing * 0.96, 0], [L.rCasing * 0.96, 0.008 * S], [L.rCasing * 0.80, 0.012 * S],
        [L.rCasing, 0.018 * S], [L.rCasing * 0.94, L.roundLen * 0.56],
        [L.rBullet * 1.05, L.roundLen * 0.68], [L.rBullet * 1.05, L.roundLen * 0.74], [0, L.roundLen * 0.74]
    ], 14);
    const bulletGeo = makeLatheProfile([
        [0, L.roundLen * 0.71], [L.rBullet, L.roundLen * 0.71], [L.rBullet * 0.92, L.roundLen * 0.84],
        [L.rBullet * 0.52, L.roundLen * 0.95], [0, L.roundLen]
    ], 14);

    const roundOffsets = [
        { name: 'top', x: 0.008 * S, y: lipBaseY + 0.018 * S, z: spTop.z - L.roundLen * 0.44, pitch: -0.05 },
        { name: 'sub', x: -0.009 * S, y: lipBaseY + 0.004 * S, z: spTop.z - L.roundLen * 0.46, pitch: -0.04 }
    ];
    for (const rd of roundOffsets) {
        const cMesh = markNamedPart(makeMesh(`mag_round_${rd.name}_casing`, casingGeo, matBrass));
        cMesh.position.set(rd.x, rd.y, rd.z);
        cMesh.rotation.set(Math.PI * 0.5 + rd.pitch, 0, 0);
        animGroup.add(cMesh);

        const bMesh = makeMesh(`mag_round_${rd.name}_bullet`, bulletGeo, matCopper);
        bMesh.position.set(rd.x, rd.y, rd.z);
        bMesh.rotation.set(Math.PI * 0.5 + rd.pitch, 0, 0);
        animGroup.add(bMesh);
    }
    casingGeo.dispose();
    bulletGeo.dispose();

    // 5. Horizontal Grip Waffle Ribs & Curved Front/Rear Spine Rails
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 1.09, 0.013 * S, L.bodyD * 0.82, 0.004 * S, 1, 2.3
    ));
    for (let i = 0; i < L.ribCount; i++) {
        const t = 0.14 + (i / Math.max(1, L.ribCount - 1)) * 0.64;
        const sp = evalSpine(t);
        const rib = makeMesh(`mag_waffle_rib_${i + 1}`, ribGeo, matBody);
        rib.position.set(0, sp.y, sp.z);
        rib.rotation.x = sp.tiltX;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const frontSpinePts = [];
    const rearSpinePts = [];
    for (let i = 0; i <= 8; i++) {
        const t = 0.03 + (i / 8) * 0.94;
        const sp = evalSpine(t);
        const dScale = 1.0 - 0.04 * t;
        frontSpinePts.push([0, sp.y, sp.z + hd * dScale + 0.004 * S]);
        rearSpinePts.push([0, sp.y, sp.z - hd * dScale - 0.004 * S]);
    }
    const frontSpineGeo = makeTaperedTube(frontSpinePts, 0.010 * S, 12, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
    animGroup.add(makeMesh('mag_spine_rail_front', frontSpineGeo, matRubber));
    frontSpineGeo.dispose();

    const rearSpineGeo = makeTaperedTube(rearSpinePts, 0.010 * S, 12, 6, { profile: 'd_trim', normalHint: [0, 0, -1] });
    animGroup.add(makeMesh('mag_spine_rail_rear', rearSpineGeo, matRubber));
    rearSpineGeo.dispose();

    // 6. Dual-Side Recessed Witness Windows + Visible Brass Rounds + Night Pips
    const spWin = evalSpine(0.46);
    const winH = Math.min(L.bodyH * 0.44, 0.14 * S);
    const winD = 0.042 * S;
    const winFrameGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(0.016 * S, winH, winD, 0.007 * S, 0.009 * S, 0.002 * S, { upAxis: '+x' }));
    const winFrameGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(0.016 * S, winH, winD, 0.007 * S, 0.009 * S, 0.002 * S, { upAxis: '-x' }));
    const winGlassGeo = makeRoundedBox(0.003 * S, winH - 0.012 * S, winD - 0.012 * S, 0.001 * S, 1, 2.2);
    const winPipGeo = makeRoundedBox(0.006 * S, 0.010 * S, winD * 0.56, 0.002 * S, 1, 2.2);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const frame = markNamedPart(makeMesh(idx === 0 ? 'mag_window_frame_r' : 'mag_window_frame_l', sgn > 0 ? winFrameGeoL : winFrameGeoR, matSteel));
        frame.position.set(sgn * (hw + 0.001 * S), spWin.y, spWin.z + 0.010 * S);
        frame.rotation.x = spWin.tiltX;
        animGroup.add(frame);

        const glass = makeMesh(idx === 0 ? 'mag_window_glass_r' : 'mag_window_glass_l', winGlassGeo, matWindowGlass, false);
        glass.position.set(sgn * (hw + 0.007 * S), spWin.y, spWin.z + 0.010 * S);
        glass.rotation.x = spWin.tiltX;
        animGroup.add(glass);

        for (let r = 0; r < L.winRounds; r++) {
            const frac = (r + 0.5) / L.winRounds - 0.5;
            const pip = makeMesh(`mag_window_round_${idx === 0 ? 'r' : 'l'}_${r + 1}`, winPipGeo, r === 0 ? matEmissive : matBrass);
            pip.position.set(sgn * (hw + 0.002 * S), spWin.y + frac * (winH - 0.026 * S), spWin.z + 0.010 * S);
            pip.rotation.x = spWin.tiltX;
            animGroup.add(pip);
        }
    }
    winFrameGeoL.dispose();
    winFrameGeoR.dispose();
    winGlassGeo.dispose();
    winPipGeo.dispose();

    // Localized Rear-Spine Tritium/LED Count Pips (<= 10% Emissive Accent)
    const ledPipGeo = makeRoundedBox(0.020 * S, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const spLed = evalSpine(0.30 + i * 0.16);
        const dScale = 1.0 - 0.04 * (0.30 + i * 0.16);
        const led = makeMesh(`mag_tritium_pip_${i + 1}`, ledPipGeo, matEmissive, false);
        led.position.set(0, spLed.y, spLed.z - hd * dScale - 0.011 * S);
        led.rotation.x = spLed.tiltX;
        animGroup.add(led);
    }
    ledPipGeo.dispose();

    // 7. Structure Knob 1: Tactical Rear-Angled Ranger Pull-Loop
    if (hasPullLoop) {
        const zRear = spBot.z - L.bodyD * 0.54;
        const loopPts = [
            [-L.bodyW * 0.34, L.baseH * 0.62, zRear + 0.016 * S],
            [-L.bodyW * 0.36, L.baseH * 0.50, zRear - 0.036 * S],
            [-L.bodyW * 0.22, L.baseH * 0.40, zRear - 0.064 * S],
            [0, L.baseH * 0.38, zRear - 0.072 * S],
            [L.bodyW * 0.22, L.baseH * 0.40, zRear - 0.064 * S],
            [L.bodyW * 0.36, L.baseH * 0.50, zRear - 0.036 * S],
            [L.bodyW * 0.34, L.baseH * 0.62, zRear + 0.016 * S]
        ];
        const loopGeo = bakeConvexEdgeHighlight(makeTaperedTube(loopPts, 0.011 * S, 16, 8, { profile: 'strap', normalHint: [0, 1, 0] }));
        animGroup.add(markNamedPart(makeMesh('mag_ranger_pull_loop', loopGeo, matRubber)));
        loopGeo.dispose();

        const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.bodyW * 1.18, 10);
        const pin = makeMesh('mag_pull_retention_pin', pinGeo, matSteel);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(0, L.baseH * 0.60, zRear + 0.014 * S);
        animGroup.add(pin);
        pinGeo.dispose();
    }

    // 8. Structure Knob 2: Machined Tactical Coupler Clamp
    if (hasCouplerClamp) {
        const spMid = evalSpine(0.50);
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.bodyW * 1.32, 0.056 * S, L.bodyD * 1.16, 0.008 * S, 2, 2.3
        ));
        const clampMesh = markNamedPart(makeMesh('mag_coupler_clamp', clampGeo, matSteel));
        clampMesh.position.set(0, spMid.y, spMid.z);
        clampMesh.rotation.x = spMid.tiltX;
        animGroup.add(clampMesh);
        clampGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.026 * S, 0.044 * S, L.bodyD * 0.66, 0.005 * S, 1, 2.3
        ));
        const lug = makeMesh('mag_coupler_side_lug', lugGeo, matRubber);
        lug.position.set(L.bodyW * 0.72, spMid.y, spMid.z);
        lug.rotation.x = spMid.tiltX;
        animGroup.add(lug);
        lugGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
        for (const [bi, bz] of [-0.036 * S, 0.036 * S].entries()) {
            const bolt = makeMesh(`mag_coupler_bolt_${bi + 1}`, boltGeo, matBrass);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(L.bodyW * 0.85, spMid.y, spMid.z + bz);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mag_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}