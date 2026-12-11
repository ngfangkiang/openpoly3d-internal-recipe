// Asset: military_field_hospital_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'military_field_hospital_tent',
    name: 'Military Field Hospital Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'military', 'hospital', 'tent', 'medical', 'rts', 'camp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'un_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        hasMedEvacRig: { type: 'boolean', group: 'structure', default: true },
        hasGuyLinesAndStakes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Field Hospital',
            values: { colorway: 'olive_drab', accentColor: '', tentWidth: 4.8, hasMedEvacRig: true, hasGuyLinesAndStakes: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Triage Tent',
            values: { colorway: 'olive_drab', accentColor: '', tentWidth: 4.0, hasMedEvacRig: false, hasGuyLinesAndStakes: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Command Surgical Ward',
            values: { colorway: 'desert_tan', accentColor: '', tentWidth: 5.6, hasMedEvacRig: true, hasGuyLinesAndStakes: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Triage Ops',
            values: { colorway: 'olive_drab', accentColor: '#FF9E2C', tentWidth: 4.8, hasMedEvacRig: true, hasGuyLinesAndStakes: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Peacekeeper Med Post',
            values: { colorway: 'un_white', accentColor: '#00E5FF', tentWidth: 5.2, hasMedEvacRig: false, hasGuyLinesAndStakes: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_field_generator', 'military_medical_crate', 'camp_watch_tower', 'armored_ambulance_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'un_white'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 4.0, 5.6, 4.8);
    const hasMedEvacRig = options.hasMedEvacRig !== undefined ? Boolean(options.hasMedEvacRig) : true;
    const hasGuyLinesAndStakes = options.hasGuyLinesAndStakes !== undefined ? Boolean(options.hasGuyLinesAndStakes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, hasMedEvacRig, hasGuyLinesAndStakes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            canvas: '#5A6B4A', roof: '#4A593C', skirt: '#394230', trim: '#3A414A',
            wood: '#8A643E', ground: '#70685A', sandbag: '#B5A17D', cross: '#C93B4B', glow: '#FF9E2C'
        },
        desert_tan: {
            canvas: '#C9B38C', roof: '#B49C74', skirt: '#7D6D52', trim: '#46413A',
            wood: '#8C6239', ground: '#A68D6A', sandbag: '#D4C29A', cross: '#C93B4B', glow: '#FF9E2C'
        },
        un_white: {
            canvas: '#E8EDF2', roof: '#D5DEE8', skirt: '#4B5E73', trim: '#2E3A48',
            wood: '#8E6B47', ground: '#6E747C', sandbag: '#C4B79C', cross: '#D62839', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (tentWidth + 2.2) * S,
        plinthH: 0.22 * S,
        plinthD: 5.2 * S,
        deckW: (tentWidth + 0.36) * S,
        deckH: 0.10 * S,
        deckD: 3.76 * S,
        wallW: tentWidth * S,
        wallH: 2.15 * S,
        wallD: 3.40 * S,
        wallTaper: 0.92,
        roofW: (tentWidth + 0.62) * S,
        roofD: 4.18 * S,
        pitchH: 1.48 * S,
        roofThick: 0.14 * S,
        roofSag: 0.08 * S,
        hasMedEvacRig,
        hasGuyLinesAndStakes
    });

    const matGround = makeMat('mat_tent_ground', 'stone_mineral', {
        color: pal.ground, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRoof = makeMat('mat_tent_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSkirt = makeMat('mat_tent_skirt', 'cloth_accent', {
        color: pal.skirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matSandbag = makeMat('mat_tent_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.16, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_tent_steel', 'metal_hardware', {
        color: '#9BA7B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_tent_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_tent_beacon_glow', 'emissive_core', {
        color: '#FF3B4B', roughness: 0.12, metalness: 0.08,
        emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_ground) matByName.mat_tent_ground.color.set(p.ground);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_roof) matByName.mat_tent_roof.color.set(p.roof);
        if (matByName.mat_tent_skirt) matByName.mat_tent_skirt.color.set(p.skirt);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_sandbag) matByName.mat_tent_sandbag.color.set(p.sandbag);
        if (matByName.mat_tent_window_glow) {
            matByName.mat_tent_window_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_tent_window_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'tent_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45),
        matGround
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckY = L.plinthH + L.deckH * 0.5 - 0.015 * S;
    const deckTopY = L.plinthH + L.deckH - 0.015 * S;
    const deckMesh = markNamedPart(makeMesh(
        'tent_floor_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5),
        matWood
    ));
    deckMesh.position.set(0, deckY, 0);
    animGroup.add(deckMesh);

    const wallBaseY = deckTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh(
        'tent_canvas_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.09 * S, 2, 2.4, L.wallTaper),
        matCanvas
    ));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const mudSkirt = makeMesh(
        'tent_mud_skirt',
        makeRoundedBox(L.wallW + 0.08 * S, 0.34 * S, L.wallD + 0.08 * S, 0.05 * S, 2, 2.45, 0.98),
        matSkirt
    );
    mudSkirt.position.set(0, wallBaseY + 0.17 * S, 0);
    animGroup.add(mudSkirt);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.wallH + 0.04 * S, 0.11 * S, 0.025 * S, 1, 2.5));
    const ribXs = [-L.wallW * 0.47, -L.wallW * 0.18, L.wallW * 0.18, L.wallW * 0.47];
    for (const [ri, rx] of ribXs.entries()) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`tent_frame_rib_${ri}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matSteel);
            rib.position.set(rx, wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.485));
            rib.rotation.x = sz * 0.04;
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh(
        'tent_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgePole = markNamedPart(makeMesh(
        'tent_ridge_pole',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.16 * S, 0.18 * S, 0.04 * S, 2, 2.45)),
        matSteel
    ));
    ridgePole.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgePole);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.24 * S, 0.44 * S, 0.04 * S, 2, 2.45, 0.88));
    const ventCapGeo = makeRoundedBox(0.68 * S, 0.08 * S, 0.54 * S, 0.025 * S, 2, 2.45);
    for (const sgn of [-1, 1]) {
        const vx = sgn * (L.wallW * 0.26);
        const vent = makeMesh(`tent_roof_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
        vent.position.set(vx, roofBaseY + L.pitchH + 0.04 * S, 0);
        const cap = makeMesh(`tent_roof_vent_cap_${sgn > 0 ? 'l' : 'r'}`, ventCapGeo, matRoof);
        cap.position.set(vx, roofBaseY + L.pitchH + 0.19 * S, 0);
        animGroup.add(vent, cap);
    }
    ventGeo.dispose();
    ventCapGeo.dispose();

    const vestW = 1.46 * S;
    const vestH = 1.84 * S;
    const vestD = 0.34 * S;
    const vestZ = L.wallD * 0.5 + 0.06 * S;
    const vestibule = markNamedPart(makeMesh(
        'tent_front_vestibule',
        makeRecessedPanel(vestW, vestH, vestD, 0.14 * S, 0.24 * S, 0.025 * S),
        matSkirt
    ));
    vestibule.position.set(0, wallBaseY + vestH * 0.5, vestZ);
    animGroup.add(vestibule);

    const entryGlow = makeMesh(
        'tent_entry_glow',
        makeRoundedBox(vestW - 0.32 * S, vestH - 0.32 * S, 0.05 * S, 0.015 * S, 1, 2.5),
        matGlow,
        false
    );
    entryGlow.position.set(0, wallBaseY + vestH * 0.5, vestZ - 0.02 * S);
    animGroup.add(entryGlow);

    const flapProfile = [[0, 0], [0.11 * S, 0.02 * S], [0.13 * S, vestH * 0.45], [0.12 * S, vestH * 0.92], [0, vestH * 0.95]];
    const flapGeo = makeLatheProfile(flapProfile, 12);
    const strapGeo = makeRoundedBox(0.28 * S, 0.06 * S, 0.28 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fx = sgn * (vestW * 0.45);
        const flap = makeMesh(`tent_door_flap_${sgn > 0 ? 'l' : 'r'}`, flapGeo, matCanvas);
        flap.position.set(fx, wallBaseY + 0.06 * S, vestZ + vestD * 0.44);
        animGroup.add(flap);
        for (const [si, sy] of [0.48 * S, 1.28 * S].entries()) {
            const strap = makeMesh(`tent_flap_strap_${sgn > 0 ? 'l' : 'r'}_${si}`, strapGeo, matBrass);
            strap.position.set(fx, wallBaseY + sy, vestZ + vestD * 0.44);
            animGroup.add(strap);
        }
    }
    flapGeo.dispose();
    strapGeo.dispose();

    const awningZ = vestZ + 0.52 * S;
    const awningMesh = markNamedPart(makeMesh(
        'tent_entry_awning',
        makeRoundedBox(1.88 * S, 0.11 * S, 0.94 * S, 0.03 * S, 2, 2.45),
        matRoof
    ));
    awningMesh.position.set(0, wallBaseY + vestH + 0.12 * S, awningZ);
    awningMesh.rotation.x = 0.18;
    animGroup.add(awningMesh);

    for (const sgn of [-1, 1]) {
        const px = sgn * 0.82 * S;
        makeStrutBetween(
            `awning_pole_${sgn > 0 ? 'l' : 'r'}`,
            [px, L.plinthH - 0.02 * S, awningZ + 0.34 * S],
            [px, wallBaseY + vestH + 0.06 * S, awningZ + 0.34 * S],
            0.038 * S,
            matSteel,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    const entryStep = makeMesh(
        'tent_entry_step',
        makeRoundedBox(1.48 * S, 0.09 * S, 0.46 * S, 0.025 * S, 2, 2.5),
        matWood
    );
    entryStep.position.set(0, L.plinthH + 0.035 * S, vestZ + 0.38 * S);
    animGroup.add(entryStep);

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.64 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.46 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const blindGeo = makeRoundedBox(0.84 * S, 0.14 * S, 0.16 * S, 0.04 * S, 2, 2.4);
    const winY = wallBaseY + 1.24 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [
        [1, L.wallW * 0.31, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, -L.wallW * 0.31, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [3, L.wallW * 0.28, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [4, -L.wallW * 0.28, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [5, L.wallW * 0.5 * taperAtWin + 0.03 * S, 0, Math.PI * 0.5, -slopeX],
        [6, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matSkirt);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tent_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wb = makeMesh(`tent_win_blind_${wi}`, blindGeo, matRoof);
        wb.position.set(wx + Math.sin(ry) * 0.05 * S, winY + 0.36 * S, wz + Math.cos(ry) * 0.05 * S);
        wb.rotation.y = ry;
        animGroup.add(wf, wg, wb);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    blindGeo.dispose();

    const hvacZ = -(L.wallD * 0.5 + 0.44 * S);
    const hvacUnit = markNamedPart(makeMesh(
        'tent_hvac_unit',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.72 * S, 0.56 * S, 0.05 * S, 2, 2.45)),
        matTrim
    ));
    hvacUnit.position.set(0, L.plinthH + 0.34 * S, hvacZ);
    const hvacGrille = makeMesh(
        'tent_hvac_grille',
        makeRecessedPanel(0.64 * S, 0.44 * S, 0.10 * S, 0.05 * S, 0.06 * S, 0.015 * S, { upAxis: '-z' }),
        matSteel
    );
    hvacGrille.position.set(0, L.plinthH + 0.36 * S, hvacZ - 0.25 * S);
    const hvacDuct = makeMesh(
        'tent_hvac_duct',
        makeTaperedTube(
            [[0, L.plinthH + 0.58 * S, hvacZ + 0.14 * S], [0, L.plinthH + 0.84 * S, hvacZ + 0.32 * S], [0, L.plinthH + 0.80 * S, -L.wallD * 0.46]],
            [0.13 * S, 0.13 * S, 0.12 * S],
            12,
            10
        ),
        matSkirt
    );
    animGroup.add(hvacUnit, hvacGrille, hvacDuct);

    const drawMedicalBadge = (ctx2d, w, h, label) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#F7FAFC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.lineWidth = w * 0.045;
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.stroke();
        ctx2d.fillStyle = '#C93B4B';
        const armW = w * 0.19;
        const armL = w * 0.54;
        ctx2d.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx2d.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
        if (label) {
            ctx2d.fillStyle = '#2B323C';
            ctx2d.font = `bold ${Math.round(w * 0.10)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(label, cx, h * 0.86, w * 0.56);
        }
    };

    const medBadgeMat = makeCanvasDecal('mat_med_cross_badge', (ctx2d, w, h) => {
        drawMedicalBadge(ctx2d, w, h, 'MED-01');
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.06 });

    const medRoofMat = makeCanvasDecal('mat_med_cross_roof', (ctx2d, w, h) => {
        drawMedicalBadge(ctx2d, w, h, '');
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.52, metalness: 0.04 });

    const frontSignBoard = markNamedPart(makeMesh(
        'tent_med_sign_front',
        makeRoundedBox(0.76 * S, 0.76 * S, 0.08 * S, 0.03 * S, 2, 2.5),
        matSteel
    ));
    frontSignBoard.position.set(0, wallBaseY + vestH + 0.52 * S, L.wallD * 0.48 + 0.08 * S);
    animGroup.add(frontSignBoard);
    mountSurfaceDecal('med_cross_front_decal', frontSignBoard, medBadgeMat, [0.64 * S, 0.64 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const roofSignPad = makeMesh(
        'tent_med_roof_pad',
        makeRoundedBox(1.24 * S, 0.05 * S, 1.24 * S, 0.02 * S, 2, 2.5),
        matRoof
    );
    roofSignPad.position.set(0, roofBaseY + L.pitchH * 0.60, L.roofD * 0.22);
    roofSignPad.rotation.x = Math.atan2(L.pitchH, L.roofD * 0.5) - 0.06;
    animGroup.add(roofSignPad);
    mountSurfaceDecal('med_cross_roof_decal', roofSignPad, medRoofMat, [1.08 * S, 1.08 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const rearSignBoard = makeMesh(
        'tent_med_sign_rear',
        makeRoundedBox(0.68 * S, 0.68 * S, 0.08 * S, 0.03 * S, 2, 2.5),
        matSteel
    );
    rearSignBoard.position.set(0, wallBaseY + 1.56 * S, -(L.wallD * 0.48 + 0.06 * S));
    animGroup.add(rearSignBoard);
    mountSurfaceDecal('med_cross_rear_decal', rearSignBoard, medBadgeMat, [0.58 * S, 0.58 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    if (L.hasMedEvacRig) {
        const genX = L.wallW * 0.5 + 0.54 * S;
        const genZ = -0.35 * S;
        const genBody = markNamedPart(makeMesh(
            'field_generator_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.78 * S, 1.12 * S, 0.06 * S, 2, 2.45)),
            matTrim
        ));
        genBody.position.set(genX, L.plinthH + 0.37 * S, genZ);
        const genLouver = makeMesh(
            'field_generator_louver',
            makeRecessedPanel(0.12 * S, 0.44 * S, 0.68 * S, 0.05 * S, 0.07 * S, 0.015 * S, { upAxis: '+x' }),
            matSteel
        );
        genLouver.position.set(genX + 0.33 * S, L.plinthH + 0.40 * S, genZ);
        const genExhaust = makeMesh(
            'field_generator_exhaust',
            makeTaperedTube(
                [[genX - 0.14 * S, L.plinthH + 0.72 * S, genZ - 0.32 * S], [genX - 0.14 * S, L.plinthH + 1.38 * S, genZ - 0.32 * S], [genX + 0.02 * S, L.plinthH + 1.52 * S, genZ - 0.32 * S]],
                [0.055 * S, 0.05 * S, 0.045 * S],
                10,
                8
            ),
            matSteel
        );
        const genCable = makeMesh(
            'field_generator_cable',
            makeTaperedTube(
                [[genX - 0.32 * S, L.plinthH + 0.18 * S, genZ + 0.24 * S], [genX - 0.48 * S, L.plinthH + 0.06 * S, genZ + 0.36 * S], [L.wallW * 0.46, L.plinthH + 0.22 * S, genZ + 0.38 * S]],
                0.032 * S,
                10,
                8
            ),
            matTrim
        );
        animGroup.add(genBody, genLouver, genExhaust, genCable);

        const mastX = -(L.wallW * 0.5 + 0.48 * S);
        const mastZ = -L.wallD * 0.36;
        const mastBase = makeMesh(
            'radio_mast_base',
            makeRoundedBox(0.36 * S, 0.24 * S, 0.36 * S, 0.04 * S, 2, 2.5),
            matTrim
        );
        mastBase.position.set(mastX, L.plinthH + 0.10 * S, mastZ);
        const mastTopY = roofBaseY + L.pitchH + 0.85 * S;
        const mastPole = markNamedPart(makeStrutBetween(
            'radio_mast_pole',
            [mastX, L.plinthH + 0.16 * S, mastZ],
            [mastX, mastTopY, mastZ],
            [0.055 * S, 0.032 * S],
            matSteel,
            { parent: animGroup, embed: 0.03 * S }
        ));
        makeStrutBetween(
            'radio_mast_brace',
            [mastX, wallBaseY + L.wallH * 0.72, mastZ],
            [-L.wallW * 0.46, wallBaseY + L.wallH * 0.72, mastZ],
            0.024 * S,
            matSteel,
            { parent: animGroup, embed: 0.03 * S }
        );
        const beaconDome = markNamedPart(makeMesh(
            'triage_beacon_lens',
            makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.10 * S, 0.14 * S], [0.05 * S, 0.20 * S], [0, 0.22 * S]], 12),
            matBeacon,
            false
        ));
        beaconDome.position.set(mastX, mastTopY - 0.02 * S, mastZ);
        animGroup.add(mastBase, beaconDome);
        void mastPole;

        const crateX = -(L.wallW * 0.5 + 0.54 * S);
        const crateZ = 0.72 * S;
        const crate1 = markNamedPart(makeMesh(
            'med_supply_crate_1',
            bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.42 * S, 0.78 * S, 0.04 * S, 2, 2.45)),
            matWood
        ));
        crate1.position.set(crateX, L.plinthH + 0.19 * S, crateZ);
        crate1.rotation.y = (rand() - 0.5) * 0.08;
        const crate2 = makeMesh(
            'med_supply_crate_2',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.62 * S, 0.035 * S, 2, 2.45)),
            matCanvas
        );
        crate2.position.set(crateX + 0.02 * S, L.plinthH + 0.56 * S, crateZ - 0.03 * S);
        crate2.rotation.y = (rand() - 0.5) * 0.14;
        const latchGeo = makeRoundedBox(0.06 * S, 0.10 * S, 0.12 * S, 0.015 * S, 1, 2.5);
        for (const [li, ly] of [L.plinthH + 0.24 * S, L.plinthH + 0.58 * S].entries()) {
            const latch = makeMesh(`med_crate_latch_${li}`, latchGeo, matBrass);
            latch.position.set(crateX - (li === 0 ? 0.28 * S : 0.21 * S), ly, crateZ);
            animGroup.add(latch);
        }
        latchGeo.dispose();
        animGroup.add(crate1, crate2);

        const strX = -(L.wallW * 0.5 + 0.16 * S);
        const strZ = 1.44 * S;
        const stretcherBed = makeMesh(
            'field_stretcher_bed',
            makeRoundedBox(0.10 * S, 1.46 * S, 0.52 * S, 0.03 * S, 2, 2.45),
            matSandbag
        );
        stretcherBed.position.set(strX, L.plinthH + 0.72 * S, strZ);
        stretcherBed.rotation.z = -0.14;
        animGroup.add(stretcherBed);
        for (const sz of [-0.22 * S, 0.22 * S]) {
            makeStrutBetween(
                `stretcher_pole_${sz > 0 ? 'f' : 'b'}`,
                [strX - 0.10 * S, L.plinthH - 0.01 * S, strZ + sz],
                [strX + 0.10 * S, L.plinthH + 1.56 * S, strZ + sz],
                0.024 * S,
                matWood,
                { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    if (L.hasGuyLinesAndStakes) {
        const stakeGeo = makeRoundedBox(0.08 * S, 0.26 * S, 0.08 * S, 0.02 * S, 1, 2.5);
        const cornerX = L.wallW * 0.48;
        const cornerZ = L.wallD * 0.48;
        const stakeX = L.wallW * 0.5 + 0.82 * S;
        const stakeZ = L.wallD * 0.5 + 0.62 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const st = makeMesh(`tent_stake_${tag}`, stakeGeo, matSteel);
                st.position.set(sx * stakeX, L.plinthH + 0.08 * S, sz * stakeZ);
                st.rotation.set(sz * 0.26, 0, -sx * 0.26);
                animGroup.add(st);
                makeStrutBetween(
                    `tent_guyline_${tag}`,
                    [sx * cornerX, roofBaseY + 0.08 * S, sz * cornerZ],
                    [sx * stakeX, L.plinthH + 0.14 * S, sz * stakeZ],
                    0.014 * S,
                    matSandbag,
                    { parent: animGroup, embed: 0.02 * S }
                );
            }
        }
        stakeGeo.dispose();

        const bagGeo = makeRoundedBox(0.46 * S, 0.18 * S, 0.26 * S, 0.07 * S, 2, 2.3);
        const bermBaseX = L.wallW * 0.34;
        const bermBaseZ = L.wallD * 0.5 + 0.48 * S;
        const bagCoords = [
            [bermBaseX - 0.24 * S, L.plinthH + 0.08 * S, bermBaseZ, 0.06],
            [bermBaseX + 0.22 * S, L.plinthH + 0.08 * S, bermBaseZ - 0.02 * S, -0.05],
            [bermBaseX + 0.66 * S, L.plinthH + 0.08 * S, bermBaseZ - 0.12 * S, -0.22],
            [bermBaseX, L.plinthH + 0.24 * S, bermBaseZ - 0.02 * S, 0.03],
            [bermBaseX + 0.44 * S, L.plinthH + 0.24 * S, bermBaseZ - 0.08 * S, -0.14]
        ];
        for (const [bi, bx, by, bz, bry] of bagCoords.map((c, idx) => [idx, ...c])) {
            const bag = makeMesh(`tent_sandbag_${bi}`, bagGeo, matSandbag);
            bag.position.set(bx, by, bz);
            bag.rotation.set((rand() - 0.5) * 0.05, bry, (rand() - 0.5) * 0.05);
            animGroup.add(bag);
        }
        bagGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.08 * S, vestZ + 0.62 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, wallBaseY + vestH + 0.52 * S, L.wallD * 0.48 + 0.14 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_field_hospital_tent', type: 'box', parentNode: animGroup, layer: 'architecture' });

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