// Asset: tactical_drone_pad | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS drone launch & recharge pad with rotating radar mast, blast shield, and night beacons.

export const meta = {
    id: 'tactical_drone_pad',
    name: 'Tactical Drone Pad',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['drone_landing_deck', 'rotating_radar', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts_base', 'military', 'tactical', 'drone_pad', 'helipad', 'radar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_ops', options: ['olive_ops', 'arctic_recon', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        beaconCount: { type: 'number', group: 'structure', default: 4, min: 4, max: 8, step: 2 },
        hasDroneClamps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Ops Pad', values: { colorway: 'olive_ops', accentColor: '', padWidth: 4.2, beaconCount: 4, hasDroneClamps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Micro Pad', values: { colorway: 'olive_ops', accentColor: '', padWidth: 3.6, beaconCount: 4, hasDroneClamps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Command Pad', values: { colorway: 'desert_sand', accentColor: '', padWidth: 4.8, beaconCount: 8, hasDroneClamps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Beacon Pad', values: { colorway: 'arctic_recon', accentColor: '#00E5FF', padWidth: 4.2, beaconCount: 6, hasDroneClamps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Fast-Launch Pad', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', padWidth: 4.5, beaconCount: 8, hasDroneClamps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_recon_drone', 'rts_radar_relay_tower', 'armored_battery_supply_crate', 'tactical_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_ops', 'arctic_recon', 'desert_sand'], 'olive_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padWidth = clamp(options.padWidth, 3.6, 4.8, 4.2);
    const beaconCount = clampInt(options.beaconCount, 4, 8, 4);
    const hasDroneClamps = options.hasDroneClamps !== undefined ? Boolean(options.hasDroneClamps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, padWidth, beaconCount, hasDroneClamps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_ops: { armor: '#4E5D46', trim: '#343C38', concrete: '#727A84', deck: '#383E46', hazard: '#E5A932', glow: '#00E5FF' },
        arctic_recon: { armor: '#C8D4DE', trim: '#3D4B5A', concrete: '#7F8B96', deck: '#3A434E', hazard: '#FF8A2B', glow: '#00E5FF' },
        desert_sand: { armor: '#C6A87C', trim: '#534538', concrete: '#8E8476', deck: '#403B36', hazard: '#E89B2D', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (padWidth + 0.92) * S,
        plinthD: (padWidth + 0.92) * S,
        plinthH: 0.26 * S,
        deckW: padWidth * 0.82 * S,
        deckD: padWidth * 0.82 * S,
        deckH: 0.34 * S,
        rPlate: padWidth * 0.36 * S,
        plateH: 0.08 * S,
        kioskW: 0.72 * S,
        kioskH: 1.32 * S,
        kioskD: 0.68 * S,
        mastH: 1.56 * S,
        bayW: 0.68 * S,
        bayH: 0.82 * S,
        bayD: 0.96 * S,
        rBeacon: 0.105 * S,
        rCanister: 0.13 * S,
        beaconCount,
        hasDroneClamps
    });

    const sm = roleProfile.smoothness || 2.45;
    const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matArmor = makeMat('mat_pad_armor', 'primary_surface', { color: pal.armor, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle' });
    const matDeck = makeMat('mat_pad_deck', 'secondary_trim', { color: pal.deck, roughness: 0.74, metalness: 0.06, microKind: 'rubber', weathering: 'subtle' });
    const matTrim = makeMat('mat_pad_trim', 'secondary_trim', { color: pal.trim, roughness: 0.66, metalness: 0.10 });
    const matHazard = makeMat('mat_pad_hazard', 'cloth_accent', { color: pal.hazard, roughness: 0.46, metalness: 0.08 });
    const matSteel = makeMat('mat_pad_steel', 'metal_hardware', { color: '#9BA7B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_pad_iron', 'metal_hardware', { color: '#39414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matRadarSpin = makeMat('mat_pad_radar_spin', 'metal_hardware', { color: '#B4C0CC', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_pad_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
        if (matByName.mat_pad_armor) matByName.mat_pad_armor.color.set(p.armor);
        if (matByName.mat_pad_deck) matByName.mat_pad_deck.color.set(p.deck);
        if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
        if (matByName.mat_pad_hazard) matByName.mat_pad_hazard.color.set(p.hazard);
        if (matByName.mat_pad_beacon_glow) {
            matByName.mat_pad_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_beacon_glow, g, 0.26);
            setNightEmissive(matByName.mat_pad_beacon_glow, g, 1.65);
        }
    });

    const makeOctPts = (hw, hd, cut) => [
        [-hw + cut, -hd], [hw - cut, -hd],
        [hw, -hd + cut], [hw, hd - cut],
        [hw - cut, hd], [-hw + cut, hd],
        [-hw, hd - cut], [-hw, -hd + cut]
    ];

    const plinthHalfW = L.plinthW * 0.5;
    const plinthHalfD = L.plinthD * 0.5;
    const plinthCut = 0.52 * S;
    const plinthGeo = makeBeveledExtrude(makeOctPts(plinthHalfW, plinthHalfD, plinthCut), L.plinthH, 0.03 * S, { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2 });
    const plinthMesh = markNamedPart(makeMesh('pad_foundation_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.38 * S, 0.035 * S, 2, sm));
    const anchorOff = plinthHalfW - 0.38 * S;
    for (const [idx, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
        const anchor = makeMesh(`pad_corner_anchor_${idx}`, anchorGeo, matDarkIron);
        anchor.position.set(sx * anchorOff, L.plinthH + 0.08 * S, sz * anchorOff);
        anchor.rotation.y = Math.PI * 0.25;
        animGroup.add(anchor);
    }
    anchorGeo.dispose();

    const deckBaseY = L.plinthH - 0.02 * S;
    const deckTopY = deckBaseY + L.deckH;
    const deckMesh = markNamedPart(makeMesh('pad_armored_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.07 * S, 2, sm, 0.95), matArmor));
    deckMesh.position.set(0, deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const skirtGeo = makeRoundedBox(L.deckW + 0.14 * S, 0.11 * S, L.deckD + 0.14 * S, 0.03 * S, 2, sm);
    const skirtMesh = makeMesh('pad_deck_bumper_skirt', skirtGeo, matTrim);
    skirtMesh.position.set(0, deckBaseY + 0.065 * S, 0);
    animGroup.add(skirtMesh);

    const plateCut = L.rPlate * 0.42;
    const plateGeo = makeBeveledExtrude(makeOctPts(L.rPlate, L.rPlate, plateCut), L.plateH, 0.02 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 });
    const plateMesh = markNamedPart(makeMesh('pad_landing_plate', plateGeo, matDeck));
    const plateTopY = deckTopY + L.plateH - 0.015 * S;
    plateMesh.position.set(0, deckTopY + L.plateH * 0.5 - 0.015 * S, 0);
    animGroup.add(plateMesh);

    const padDecalMat = makeCanvasDecal('mat_pad_landing_stencil', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B3139';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 18;
        ctx2d.setLineDash([28, 16]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        ctx2d.strokeStyle = '#DCE5EE';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.fillRect(cx - 72, cy - 82, 26, 164);
        ctx2d.fillRect(cx + 46, cy - 82, 26, 164);
        ctx2d.fillRect(cx - 56, cy - 13, 112, 26);

        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DRONE PAD 04', cx, cy + 126, w * 0.56);
        ctx2d.fillText('CLEAR ZONE', cx, cy - 126, w * 0.52);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.62, metalness: 0.08 });
    mountSurfaceDecal('pad_deck_helipad_decal', plateMesh, padDecalMat, [L.rPlate * 1.72, L.rPlate * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rampDepth = 0.66 * S;
    const rampPts = [[0, 0], [rampDepth, 0], [rampDepth, 0.05 * S], [0, L.deckH - 0.02 * S]];
    const rampGeo = makeBeveledExtrude(rampPts, 1.38 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const rampMesh = markNamedPart(makeMesh('pad_front_ramp', rampGeo, matDeck));
    rampMesh.position.set(0, deckBaseY, L.deckD * 0.5 - 0.04 * S);
    animGroup.add(rampMesh);

    const bollardGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.08 * S], [0.068 * S, 0.11 * S], [0.068 * S, 0.36 * S], [0.055 * S, 0.42 * S], [0, 0.42 * S]], 12);
    for (const sgn of [-1, 1]) {
        const bollard = makeMesh(`pad_ramp_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
        bollard.position.set(sgn * 0.84 * S, L.plinthH - 0.02 * S, L.deckD * 0.5 + 0.36 * S);
        animGroup.add(bollard);
    }
    bollardGeo.dispose();

    const shieldW = L.deckW * 0.54;
    const shieldH = 0.78 * S;
    const shieldZ = -(L.deckD * 0.5 + 0.18 * S);
    const shieldMesh = markNamedPart(makeMesh('pad_blast_deflector', bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.14 * S, 0.03 * S, 2, sm)), matArmor));
    shieldMesh.position.set(0.16 * S, deckTopY + shieldH * 0.34, shieldZ);
    shieldMesh.rotation.x = -0.34;
    animGroup.add(shieldMesh);

    const shieldTrim = makeMesh('pad_blast_deflector_lip', makeRoundedBox(shieldW + 0.06 * S, 0.10 * S, 0.18 * S, 0.02 * S, 1, sm), matHazard);
    shieldTrim.position.set(0.16 * S, deckTopY + shieldH * 0.72, shieldZ - 0.12 * S);
    shieldTrim.rotation.x = -0.34;
    animGroup.add(shieldTrim);

    for (const dx of [-shieldW * 0.36, 0, shieldW * 0.36]) {
        makeStrutBetween(
            `pad_deflector_strut_${dx < 0 ? 'r' : dx > 0 ? 'l' : 'c'}`,
            [0.16 * S + dx, L.plinthH - 0.01 * S, shieldZ - 0.24 * S],
            [0.16 * S + dx, deckTopY + shieldH * 0.44, shieldZ - 0.03 * S],
            0.042 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const towerX = -(plinthHalfW - L.kioskW * 0.5 - 0.22 * S);
    const towerZ = -(plinthHalfD - L.kioskD * 0.5 - 0.24 * S);
    const kioskBaseY = L.plinthH - 0.02 * S;
    const kioskMesh = markNamedPart(makeMesh('comms_control_kiosk', makeRoundedBox(L.kioskW, L.kioskH, L.kioskD, 0.05 * S, 2, sm, 0.92), matArmor));
    kioskMesh.position.set(towerX, kioskBaseY + L.kioskH * 0.5, towerZ);
    animGroup.add(kioskMesh);

    const kioskCap = makeMesh('comms_kiosk_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW + 0.08 * S, 0.12 * S, L.kioskD + 0.08 * S, 0.03 * S, 2, sm)), matTrim);
    kioskCap.position.set(towerX, kioskBaseY + L.kioskH + 0.03 * S, towerZ);
    animGroup.add(kioskCap);

    const screenBay = makeMesh('comms_telemetry_bay', makeRecessedPanel(0.46 * S, 0.38 * S, 0.12 * S, 0.045 * S, 0.06 * S, 0.012 * S), matDarkIron);
    screenBay.position.set(towerX, kioskBaseY + L.kioskH * 0.62, towerZ + L.kioskD * 0.5 * 0.95 + 0.015 * S);
    animGroup.add(screenBay);

    const screenDecalMat = makeCanvasDecal('mat_comms_hud_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0C1B26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.54, 78, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.54);
        ctx2d.lineTo(w * 0.34 + 54, h * 0.54 - 46);
        ctx2d.stroke();
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PAD-04', w * 0.58, h * 0.34, w * 0.34);
        ctx2d.fillStyle = '#6BFF9C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CHG 98%', w * 0.58, h * 0.56, w * 0.34);
        ctx2d.fillStyle = '#FFBE42';
        ctx2d.fillText('WIND 4KT', w * 0.58, h * 0.74, w * 0.34);
    }, { width: 512, height: 384, transparent: false, roughness: 0.22, metalness: 0.05, emissive: '#00E5FF', emissiveIntensity: 0.45 });
    mountSurfaceDecal('comms_hud_screen_decal', screenBay, screenDecalMat, [0.35 * S, 0.27 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const screenGlass = makeMesh('comms_hud_glass', makeRoundedBox(0.37 * S, 0.29 * S, 0.016 * S, 0.005 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(towerX, kioskBaseY + L.kioskH * 0.62, towerZ + L.kioskD * 0.5 * 0.95 + 0.068 * S);
    animGroup.add(screenGlass);

    const mastBaseY = kioskBaseY + L.kioskH + 0.04 * S;
    const mastTopY = mastBaseY + L.mastH;
    const mastGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.13 * S, 0.14 * S], [0.085 * S, 0.22 * S], [0.07 * S, L.mastH - 0.12 * S], [0.12 * S, L.mastH - 0.04 * S], [0.12 * S, L.mastH], [0, L.mastH]], 12);
    const mastMesh = markNamedPart(makeMesh('comms_radar_mast', mastGeo, matSteel));
    mastMesh.position.set(towerX, mastBaseY, towerZ);
    animGroup.add(mastMesh);

    for (const [bx, bz] of [[0.24 * S, 0.22 * S], [-0.24 * S, -0.22 * S]]) {
        makeStrutBetween(
            `comms_mast_brace_${bx > 0 ? 'f' : 'b'}`,
            [towerX + bx, mastBaseY, towerZ + bz],
            [towerX + bx * 0.25, mastBaseY + L.mastH * 0.58, towerZ + bz * 0.25],
            0.028 * S, matDarkIron, { parent: animGroup, embed: 0.025 * S }
        );
    }

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [towerX, mastTopY + 0.08 * S, towerZ], {
        role: 'radar_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    markNamedPart(rotorPivot);

    const rotorHub = makeMesh('radar_rotor_hub', makeLatheProfile([[0, -0.10 * S], [0.11 * S, -0.10 * S], [0.13 * S, 0], [0.10 * S, 0.14 * S], [0, 0.14 * S]], 12), matRadarSpin);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.18 * S, 0.12 * S, 0.035 * S, 2, sm)), matRadarSpin);
    radarBar.position.set(0, 0.03 * S, 0);
    rotorPivot.add(rotorHub, radarBar);

    const wingletGeo = makeRoundedBox(0.08 * S, 0.28 * S, 0.18 * S, 0.02 * S, 1, sm);
    for (const sgn of [-1, 1]) {
        const wl = makeMesh(`radar_winglet_${sgn > 0 ? 'l' : 'r'}`, wingletGeo, matHazard);
        wl.position.set(sgn * 0.52 * S, 0.03 * S, 0);
        rotorPivot.add(wl);
    }
    wingletGeo.dispose();

    const mastStrobe = makeMesh('radar_top_strobe', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.065 * S, 0.07 * S], [0.045 * S, 0.13 * S], [0, 0.14 * S]], 10), matGlow, false);
    mastStrobe.position.set(0, 0.13 * S, 0);
    rotorPivot.add(mastStrobe);

    const bayX = plinthHalfW - L.bayW * 0.5 - 0.22 * S;
    const bayZ = -0.32 * S;
    const bayBaseY = L.plinthH - 0.02 * S;
    const powerBay = markNamedPart(makeMesh('pad_power_cabinet', makeRoundedBox(L.bayW, L.bayH, L.bayD, 0.045 * S, 2, sm, 0.94), matArmor));
    powerBay.position.set(bayX, bayBaseY + L.bayH * 0.5, bayZ);
    animGroup.add(powerBay);

    const ventPanel = makeMesh('pad_power_vent_recess', makeRecessedPanel(0.10 * S, 0.44 * S, 0.62 * S, 0.045 * S, 0.05 * S, 0.012 * S, { upAxis: '+x' }), matDarkIron);
    ventPanel.position.set(bayX + L.bayW * 0.5 * 0.96 + 0.01 * S, bayBaseY + L.bayH * 0.52, bayZ);
    animGroup.add(ventPanel);

    const hazDecalMat = makeCanvasDecal('mat_power_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A30';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(14, 14, w - 28, 36);
        ctx2d.fillStyle = '#181C20';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV 480V DC', w * 0.5, 41, w - 44);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('DRONE CHG', w * 0.5, h * 0.66, w - 40);
    }, { width: 256, height: 160, transparent: false, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('pad_power_hazard_decal', powerBay, hazDecalMat, [0.42 * S, 0.26 * S], {
        face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    for (const [ci, dz] of [[1, -0.22 * S], [2, 0.22 * S]]) {
        const cableGeo = makeTaperedTube([
            [bayX - L.bayW * 0.42, bayBaseY + 0.24 * S, bayZ + dz],
            [bayX - L.bayW * 0.56, bayBaseY + 0.10 * S, bayZ + dz],
            [L.deckW * 0.46, bayBaseY + 0.18 * S, bayZ + dz]
        ], 0.042 * S, 12, 8);
        animGroup.add(makeMesh(`pad_power_conduit_${ci}`, cableGeo, matDarkIron));
    }

    const crateX = plinthHalfW - 0.56 * S;
    const crateZ = plinthHalfD - 0.58 * S;
    const crateMesh = markNamedPart(makeMesh('pad_battery_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.42 * S, 0.03 * S, 2, sm)), matTrim));
    crateMesh.position.set(crateX, L.plinthH + 0.16 * S, crateZ);
    crateMesh.rotation.y = -0.18 + (rand() - 0.5) * 0.06;
    animGroup.add(crateMesh);

    const crateLid = makeMesh('pad_battery_crate_lid', makeRoundedBox(0.60 * S, 0.07 * S, 0.46 * S, 0.02 * S, 1, sm), matHazard);
    crateLid.position.set(crateX, L.plinthH + 0.34 * S, crateZ);
    crateLid.rotation.y = crateMesh.rotation.y;
    animGroup.add(crateLid);

    const canGeo = makeLatheProfile([[0, 0], [L.rCanister, 0], [L.rCanister, 0.32 * S], [L.rCanister * 0.78, 0.38 * S], [0, 0.38 * S]], 12);
    const canMesh = makeMesh('pad_spare_battery_cell', canGeo, matSteel);
    canMesh.position.set(crateX - 0.48 * S, L.plinthH - 0.01 * S, crateZ + 0.08 * S);
    animGroup.add(canMesh);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.92, 0.09 * S], [L.rBeacon * 0.72, 0.12 * S], [0, 0.12 * S]], 10);
    const beaconLensGeo = makeLatheProfile([[0, 0], [L.rBeacon * 0.66, 0], [L.rBeacon * 0.68, 0.06 * S], [L.rBeacon * 0.42, 0.10 * S], [0, 0.105 * S]], 10);
    const rBeaconRing = L.rPlate + 0.14 * S;
    for (let bi = 0; bi < L.beaconCount; bi++) {
        const ang = (bi / L.beaconCount) * Math.PI * 2 + Math.PI / L.beaconCount;
        const bx = Math.cos(ang) * rBeaconRing;
        const bz = Math.sin(ang) * rBeaconRing;
        const clampedX = Math.max(-(L.deckW * 0.44), Math.min(L.deckW * 0.44, bx));
        const clampedZ = Math.max(-(L.deckD * 0.44), Math.min(L.deckD * 0.44, bz));
        const bBase = makeMesh(`pad_beacon_base_${bi + 1}`, beaconBaseGeo, matDarkIron);
        bBase.position.set(clampedX, deckTopY - 0.015 * S, clampedZ);
        const bLens = makeMesh(`pad_beacon_lens_${bi + 1}`, beaconLensGeo, matGlow, false);
        bLens.position.set(clampedX, deckTopY + 0.095 * S, clampedZ);
        animGroup.add(bBase, bLens);
    }
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();

    if (L.hasDroneClamps) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.16 * S, 0.16 * S, 0.03 * S, 2, sm));
        const clampPadGeo = makeRoundedBox(0.42 * S, 0.07 * S, 0.10 * S, 0.02 * S, 1, sm);
        const rClamp = L.rPlate * 0.86;
        for (let ci = 0; ci < 4; ci++) {
            const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
            const cx = Math.cos(ang) * rClamp;
            const cz = Math.sin(ang) * rClamp;
            const clampBody = makeMesh(`pad_drone_clamp_${ci + 1}`, clampGeo, matSteel);
            clampBody.position.set(cx, plateTopY + 0.055 * S, cz);
            clampBody.rotation.y = -ang + Math.PI * 0.5;
            const clampGrip = makeMesh(`pad_drone_clamp_grip_${ci + 1}`, clampPadGeo, matHazard);
            clampGrip.position.set(cx - Math.cos(ang) * 0.06 * S, plateTopY + 0.11 * S, cz - Math.sin(ang) * 0.06 * S);
            clampGrip.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(clampBody, clampGrip);
        }
        clampGeo.dispose();
        clampPadGeo.dispose();

        const lightX = bayX;
        const lightZ = -(plinthHalfD - 0.42 * S);
        const floodPost = makeMesh('pad_floodlight_post', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.065 * S, 1.52 * S], [0, 1.52 * S]], 10), matDarkIron);
        floodPost.position.set(lightX, L.plinthH - 0.02 * S, lightZ);
        const floodHead = makeMesh('pad_floodlight_head', makeRoundedBox(0.36 * S, 0.16 * S, 0.18 * S, 0.025 * S, 1, sm), matTrim);
        floodHead.position.set(lightX - 0.08 * S, L.plinthH + 1.52 * S, lightZ + 0.08 * S);
        floodHead.rotation.set(0.42, -0.68, 0);
        const floodLens = makeMesh('pad_floodlight_lens', makeRoundedBox(0.28 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, sm), matGlow, false);
        floodLens.position.set(lightX - 0.13 * S, L.plinthH + 1.48 * S, lightZ + 0.14 * S);
        floodLens.rotation.set(0.42, -0.68, 0);
        animGroup.add(floodPost, floodHead, floodLens);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.deckD * 0.5 + rampDepth + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, plateTopY + 0.01 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_thruster', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [bayX, bayBaseY + L.bayH + 0.02 * S, bayZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, deckMesh, plateMesh, rampMesh], { name: 'col_pad_deck_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([kioskMesh, mastMesh, rotorPivot], { name: 'col_comms_radar_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shieldMesh, powerBay], { name: 'col_pad_ancillaries', type: 'box', parentNode: animGroup, layer: 'architecture' });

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