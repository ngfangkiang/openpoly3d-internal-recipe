// Asset: prison_corner_turret | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked reinforced concrete prison corner bastion with articulated rooftop security turret, rear service ladder, and modular wall wings.
// Rig: static_diorama with autonomous turret_yaw_pivot -> turret_pitch_pivot, 2m snap_left/snap_right sockets, and localized nightMode searchlight/beacon emissives.

export const meta = {
    id: 'prison_corner_turret',
    name: 'Prison Corner Turret',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'rotary_turret', 'perimeter_watchtower'],
    sceneTags: ['prison', 'turret', 'watchtower', 'bastion', 'modular', 'industrial', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'penitentiary_gray', options: ['penitentiary_gray', 'desert_supermax', 'rust_quarantine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasRazorWire: { type: 'boolean', group: 'structure', default: true },
        turretLoadout: { type: 'select', group: 'structure', default: 'searchlight_cannon', options: ['searchlight_cannon', 'heavy_searchlight', 'sensor_array'] },
        turretYawDeg: { type: 'number', group: 'state', default: 25, min: -180, max: 180, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Max-Sec Bastion',
            values: { colorway: 'penitentiary_gray', accentColor: '', wallHeight: 3.0, hasRazorWire: true, turretLoadout: 'searchlight_cannon', turretYawDeg: 25, nightMode: false }
        },
        compact_min: {
            label: 'Low Perimeter Post',
            values: { colorway: 'penitentiary_gray', accentColor: '', wallHeight: 2.6, hasRazorWire: false, turretLoadout: 'heavy_searchlight', turretYawDeg: 0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Supermax Tower',
            values: { colorway: 'desert_supermax', accentColor: '', wallHeight: 3.4, hasRazorWire: true, turretLoadout: 'searchlight_cannon', turretYawDeg: -35, nightMode: false }
        },
        night_or_state: {
            label: 'Lockdown Alert Night',
            values: { colorway: 'penitentiary_gray', accentColor: '#FF3B30', wallHeight: 3.0, hasRazorWire: true, turretLoadout: 'heavy_searchlight', turretYawDeg: 40, nightMode: true }
        },
        alt_silhouette: {
            label: 'Quarantine Sensor Post',
            values: { colorway: 'rust_quarantine', accentColor: '#FF9E2C', wallHeight: 3.2, hasRazorWire: false, turretLoadout: 'sensor_array', turretYawDeg: -20, nightMode: false }
        }
    },
    relatedAssets: ['prison_perimeter_wall', 'prison_security_gate', 'prison_yard_floodlight', 'prison_cell_block_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['penitentiary_gray', 'desert_supermax', 'rust_quarantine'], 'penitentiary_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasRazorWire = options.hasRazorWire !== undefined ? Boolean(options.hasRazorWire) : true;
    const turretLoadout = pick(options.turretLoadout, ['searchlight_cannon', 'heavy_searchlight', 'sensor_array'], 'searchlight_cannon');
    const turretYawDeg = clamp(options.turretYawDeg, -180, 180, 25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasRazorWire, turretLoadout, turretYawDeg, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        penitentiary_gray: {
            concrete: '#78808A',
            trim: '#525964',
            armor: '#3F4854',
            steel: '#9AA6B2',
            darkMetal: '#2B313A',
            hazard: '#E0A42B',
            beacon: '#FF3B30',
            light: '#FFF3D1',
            glass: '#8FD3F4'
        },
        desert_supermax: {
            concrete: '#B7A78F',
            trim: '#877863',
            armor: '#55524B',
            steel: '#A6A29A',
            darkMetal: '#33312E',
            hazard: '#D98C26',
            beacon: '#FF453A',
            light: '#FFF4D6',
            glass: '#9AD4E8'
        },
        rust_quarantine: {
            concrete: '#6D6B66',
            trim: '#5A4A42',
            armor: '#6E4638',
            steel: '#8C8982',
            darkMetal: '#2E2B2A',
            hazard: '#E58A2E',
            beacon: '#FF9E2C',
            light: '#FFE9B8',
            glass: '#86B8C8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.penitentiary_gray;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const lightHex = pal.light;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.20,
        sideWingW: 0.50,
        rBastion: 0.66,
        bastionZ: 0.04,
        deckY: wallHeight - 0.14,
        parapetH: 0.62,
        cupolaH: 0.32,
        towerTopY: wallHeight - 0.14 + 0.62 + 0.32,
        slewY: wallHeight - 0.14 + 0.62 + 0.32 + 0.06,
        rSlew: 0.24,
        rTrunnionSpan: 0.16,
        trunnionH: 0.22,
        yawRad: turretYawDeg * (Math.PI / 180)
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.towerTopY]
    });
    const matTrim = makeMat('mat_turret_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.towerTopY]
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72,
        microTexture: true, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_turret_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matHazard = makeMat('mat_turret_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.12
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matSearchlight = makeMat('mat_turret_searchlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.08,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.85
    });
    const matBeacon = makeMat('mat_turret_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matSlitGlow = makeMat('mat_turret_slit_glow', 'emissive_core', {
        color: '#2A333E', roughness: 0.18, metalness: 0.12,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.95 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.95
    });

    const decalSector = makeCanvasDecal('decal_sector_sign', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E0A42B';
        ctx.fillRect(10, 10, w - 20, 22);
        ctx.fillRect(10, h - 32, w - 20, 22);
        ctx.fillStyle = '#22262C';
        for (let sx = -20; sx < w + 20; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 10); ctx.lineTo(sx + 16, 10); ctx.lineTo(sx + 4, 32); ctx.lineTo(sx - 12, 32);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 32); ctx.lineTo(sx + 16, h - 32); ctx.lineTo(sx + 4, h - 10); ctx.lineTo(sx - 12, h - 10);
            ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = '#9AA6B2';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = '#E0A42B';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('MAX SECURITY // POST B', w * 0.5, h * 0.67, w - 48);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.15, transparent: false });

    const decalVoltage = makeCanvasDecal('decal_voltage_sign', (ctx, w, h) => {
        ctx.fillStyle = '#E0A42B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(16, 16, w - 32, 62);
        ctx.fillStyle = '#E0A42B';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, 48, w - 44);
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('480V', w * 0.5, h * 0.56, w - 44);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('TURRET POWER', w * 0.5, h * 0.79, w - 44);
    }, { width: 256, height: 256, roughness: 0.50, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.penitentiary_gray;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.concrete);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_dark_metal) matByName.mat_turret_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_turret_hazard) matByName.mat_turret_hazard.color.set(p.hazard);
        if (matByName.mat_turret_glass) matByName.mat_turret_glass.color.set(p.glass);
        if (matByName.mat_turret_searchlight) {
            matByName.mat_turret_searchlight.color.set(p.light);
            setDayEmissive(matByName.mat_turret_searchlight, p.light, 0.22);
            setNightEmissive(matByName.mat_turret_searchlight, p.light, 1.85);
        }
        if (matByName.mat_turret_beacon) {
            matByName.mat_turret_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_turret_beacon, bHex, 0.30);
            setNightEmissive(matByName.mat_turret_beacon, bHex, 1.65);
        }
    });

    // 1. Modular 2.000m Mating Wall Wings (Left +X, Right -X)
    const wingShaftH = L.wallH - L.corniceH;
    const wingShaftGeo = makeRoundedBox(L.sideWingW, wingShaftH, L.wallD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const wingCorniceGeo = makeRoundedBox(L.sideWingW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const wingDadoGeo = makeRoundedBox(L.sideWingW - 0.008, L.dadoH, L.wallD + 0.05, 0.012, 1, 2.6);
    const wingRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, wingShaftH - L.dadoH - 0.08, L.wallD + 0.06, 0.010, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingX = sgn * (L.wallW * 0.5 - L.sideWingW * 0.5);

        const shaft = markNamedPart(makeMesh(`wall_wing_${tag}`, wingShaftGeo, matConcrete));
        shaft.position.set(wingX, wingShaftH * 0.5, 0);
        animGroup.add(shaft);

        const dado = makeMesh(`wall_dado_${tag}`, wingDadoGeo, matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - 0.004 - (L.sideWingW - 0.008) * 0.5), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const cornice = markNamedPart(makeMesh(`wall_cornice_${tag}`, wingCorniceGeo, matTrim));
        cornice.position.set(wingX, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(cornice);

        const rib = makeMesh(`wall_buttress_rib_${tag}`, wingRibGeo, matTrim);
        rib.position.set(sgn * 0.78, L.dadoH + (wingShaftH - L.dadoH) * 0.5, 0);
        animGroup.add(rib);
    }
    wingShaftGeo.dispose();
    wingCorniceGeo.dispose();
    wingDadoGeo.dispose();
    wingRibGeo.dispose();

    // 2. Central Octagonal Concrete Corner Bastion Drum (Watertight Lathe, Flat Faces Aligned to Cardinal Axes)
    const bastionProfile = [
        [0, 0.0],
        [L.rBastion + 0.08, 0.0],
        [L.rBastion + 0.08, 0.16],
        [L.rBastion + 0.04, 0.44],
        [L.rBastion, 0.52],
        [L.rBastion, L.deckY - 0.24],
        [L.rBastion + 0.09, L.deckY - 0.06],
        [L.rBastion + 0.09, L.deckY + 0.04],
        [0, L.deckY + 0.04]
    ];
    const bastionGeo = makeLatheProfile(bastionProfile, 8, null, 28);
    const bastionDrum = markNamedPart(makeMesh('bastion_drum', bastionGeo, matConcrete));
    bastionDrum.position.set(0, 0, L.bastionZ);
    bastionDrum.rotation.y = Math.PI / 8;
    animGroup.add(bastionDrum);
    bastionGeo.dispose();

    // Concrete horizontal structural collar bands around the bastion
    const bandGeo = makeLatheProfile([
        [0, -0.045], [L.rBastion + 0.032, -0.045], [L.rBastion + 0.038, 0], [L.rBastion + 0.032, 0.045], [0, 0.045]
    ], 8, null, 25);
    for (const [bi, by] of [[1, 1.12], [2, 2.02]]) {
        const band = makeMesh(`bastion_collar_band_${bi}`, bandGeo, matTrim);
        band.position.set(0, by, L.bastionZ);
        band.rotation.y = Math.PI / 8;
        animGroup.add(band);
    }
    bandGeo.dispose();

    // Corbel brackets under the watch-deck overhang (4 diagonal corners)
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.26, 0.18, 0.014, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rC = L.rBastion - 0.02;
        const corbel = makeMesh(`bastion_corbel_${i + 1}`, corbelGeo, matTrim);
        corbel.position.set(Math.sin(ang) * rC, L.deckY - 0.18, L.bastionZ + Math.cos(ang) * rC);
        corbel.rotation.y = ang;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 3. Watch-Deck Parapet, Armored Observation Cab & Roof Cupola
    const parapetProfile = [
        [0, 0.0],
        [L.rBastion + 0.07, 0.0],
        [L.rBastion + 0.07, L.parapetH - 0.08],
        [L.rBastion + 0.10, L.parapetH - 0.05],
        [L.rBastion + 0.10, L.parapetH],
        [0, L.parapetH]
    ];
    const parapetGeo = makeLatheProfile(parapetProfile, 8, null, 28);
    const watchParapet = markNamedPart(makeMesh('watch_deck_parapet', parapetGeo, matArmor));
    watchParapet.position.set(0, L.deckY, L.bastionZ);
    watchParapet.rotation.y = Math.PI / 8;
    animGroup.add(watchParapet);
    parapetGeo.dispose();

    const cupolaProfile = [
        [0, 0.0],
        [L.rBastion - 0.02, 0.0],
        [L.rBastion - 0.06, L.cupolaH - 0.06],
        [L.rBastion - 0.14, L.cupolaH],
        [0, L.cupolaH]
    ];
    const cupolaGeo = makeLatheProfile(cupolaProfile, 8, null, 28);
    const watchCupola = markNamedPart(makeMesh('watch_deck_cupola', cupolaGeo, matTrim));
    watchCupola.position.set(0, L.deckY + L.parapetH, L.bastionZ);
    watchCupola.rotation.y = Math.PI / 8;
    animGroup.add(watchCupola);
    cupolaGeo.dispose();

    // 4 Recessed Armored Observation Embrasures (+Z, -Z, +X, -X)
    const apothemParapet = (L.rBastion + 0.07) * Math.cos(Math.PI / 8);
    const slitFrameGeo = makeRecessedPanel(0.42, 0.22, 0.07, 0.045, 0.045, 0.008);
    const slitGlassGeo = makeRoundedBox(0.32, 0.12, 0.016, 0.004, 1, 2.4);
    const slitMullionGeo = makeRoundedBox(0.028, 0.14, 0.032, 0.005, 1, 2.4);
    const embrasureDirs = [
        { tag: 'front', ang: 0, dx: 0, dz: 1 },
        { tag: 'back', ang: Math.PI, dx: 0, dz: -1 },
        { tag: 'left', ang: Math.PI * 0.5, dx: 1, dz: 0 },
        { tag: 'right', ang: -Math.PI * 0.5, dx: -1, dz: 0 }
    ];
    for (const d of embrasureDirs) {
        const frame = markNamedPart(makeMesh(`watch_embrasure_${d.tag}`, slitFrameGeo, matDarkMetal));
        frame.position.set(d.dx * (apothemParapet + 0.012), L.deckY + L.parapetH * 0.52, L.bastionZ + d.dz * (apothemParapet + 0.012));
        frame.rotation.y = d.ang;
        animGroup.add(frame);

        const glow = makeMesh(`watch_slit_glow_${d.tag}`, slitGlassGeo, matSlitGlow, false);
        glow.position.set(d.dx * (apothemParapet + 0.014), L.deckY + L.parapetH * 0.52, L.bastionZ + d.dz * (apothemParapet + 0.014));
        glow.rotation.y = d.ang;
        animGroup.add(glow);

        const mullion = makeMesh(`watch_mullion_${d.tag}`, slitMullionGeo, matSteel);
        mullion.position.set(d.dx * (apothemParapet + 0.032), L.deckY + L.parapetH * 0.52, L.bastionZ + d.dz * (apothemParapet + 0.032));
        mullion.rotation.y = d.ang;
        animGroup.add(mullion);
    }
    slitFrameGeo.dispose();
    slitGlassGeo.dispose();
    slitMullionGeo.dispose();

    // Top-down detail: armored maintenance hatch & bolted slew ring on cupola roof
    const hatchFrame = markNamedPart(makeMesh('roof_access_hatch', makeRoundedBox(0.28, 0.045, 0.24, 0.010, 1, 2.5), matDarkMetal));
    hatchFrame.position.set(0, L.towerTopY + 0.015, L.bastionZ - 0.34);
    animGroup.add(hatchFrame);

    const hatchHandle = makeMesh('roof_hatch_handle', makeRoundedBox(0.12, 0.024, 0.028, 0.006, 1, 2.5), matHazard);
    hatchHandle.position.set(0, L.towerTopY + 0.046, L.bastionZ - 0.28);
    animGroup.add(hatchHandle);

    const slewBaseGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.05, 0], [L.rSlew + 0.05, 0.04], [L.rSlew + 0.01, 0.065], [0, 0.065]
    ], 16, null, 28);
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewBaseGeo, matDarkMetal));
    slewRing.position.set(0, L.towerTopY - 0.005, L.bastionZ);
    animGroup.add(slewRing);
    slewBaseGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rBolt = L.rSlew + 0.028;
        const bolt = makeMesh(`slew_bolt_${i + 1}`, rivetGeo, matSteel);
        bolt.position.set(Math.sin(a) * rBolt, L.towerTopY + 0.042, L.bastionZ + Math.cos(a) * rBolt);
        animGroup.add(bolt);
    }

    // 4. Articulated Rooftop Security Turret (turret_yaw_pivot -> turret_pitch_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, L.bastionZ], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const turretYawOff = makeOffsetGroup(turretYawPivot, 'turret_yaw_offset', { rot: [0, L.yawRad, 0] });

    const turntableGeo = makeLatheProfile([
        [0, 0], [L.rSlew, 0], [L.rSlew, 0.055], [L.rSlew - 0.03, 0.075], [0, 0.075]
    ], 16, null, 26);
    const turntable = markNamedPart(makeMesh('turret_turntable', turntableGeo, matArmor));
    turretYawOff.add(turntable);
    turntableGeo.dispose();

    // Twin armored trunnion cheeks supporting the pitch axis
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, L.trunnionH, 0.22, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_trunnion_cheek_${tag}`, cheekGeo, matArmor);
        cheek.position.set(sgn * L.rTrunnionSpan, 0.06 + L.trunnionH * 0.5, -0.02);
        turretYawOff.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${tag}`, rivetGeo, matSteel);
        cap.rotation.z = Math.PI * 0.5;
        cap.scale.set(2.4, 1.4, 2.4);
        cap.position.set(sgn * (L.rTrunnionSpan + 0.032), 0.06 + L.trunnionH * 0.72, -0.02);
        turretYawOff.add(cap);
    }
    cheekGeo.dispose();

    const turretPitchPivot = markNamedPart(mountPivotAtLocal('turret_pitch_pivot', turretYawOff, [0, 0.06 + L.trunnionH * 0.72, -0.02], {
        role: 'turret_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-25, 35] }
    }));

    if (turretLoadout === 'sensor_array') {
        // Tactical Perimeter Radar Dish + Thermal Optic Pod
        const yokeBar = makeMesh('sensor_yoke_bar', makeRoundedBox(L.rTrunnionSpan * 2.1, 0.08, 0.14, 0.012, 1, 2.5), matDarkMetal);
        turretPitchPivot.add(yokeBar);

        const dishProfile = [
            [0, -0.06], [0.09, -0.06], [0.22, 0.0], [0.25, 0.06], [0.22, 0.065], [0.06, 0.01], [0, 0.005]
        ];
        const dishGeo = makeLatheProfile(dishProfile, 16, null, 30);
        const radarDish = markNamedPart(makeMesh('turret_radar_dish', dishGeo, matSteel));
        radarDish.rotation.x = Math.PI * 0.5;
        radarDish.position.set(0, 0.08, 0.08);
        turretPitchPivot.add(radarDish);
        dishGeo.dispose();

        const feedHorn = makeMesh('radar_feed_horn', makeRoundedBox(0.055, 0.055, 0.16, 0.012, 1, 2.4), matHazard);
        feedHorn.position.set(0, 0.08, 0.21);
        turretPitchPivot.add(feedHorn);

        const opticLens = makeMesh('sensor_optic_lens', makeRoundedBox(0.11, 0.08, 0.12, 0.012, 1, 2.4), matSearchlight, false);
        opticLens.position.set(0, -0.05, 0.10);
        turretPitchPivot.add(opticLens);

        addSocket('turret_muzzle', turretPitchPivot, [0, 0.08, 0.30], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        // Armored Industrial Searchlight Drum
        const drumRadius = turretLoadout === 'heavy_searchlight' ? 0.155 : 0.125;
        const drumLen = turretLoadout === 'heavy_searchlight' ? 0.30 : 0.26;
        const lampProfile = [
            [0, -drumLen * 0.5],
            [drumRadius * 0.72, -drumLen * 0.5],
            [drumRadius, -drumLen * 0.25],
            [drumRadius, drumLen * 0.42],
            [drumRadius + 0.022, drumLen * 0.44],
            [drumRadius + 0.022, drumLen * 0.52],
            [drumRadius * 0.88, drumLen * 0.52],
            [drumRadius * 0.88, drumLen * 0.42],
            [0, drumLen * 0.42]
        ];
        const lampGeo = makeLatheProfile(lampProfile, 16, null, 28);
        const lampHousing = markNamedPart(makeMesh('turret_searchlight_drum', lampGeo, matArmor));
        lampHousing.rotation.x = Math.PI * 0.5;
        lampHousing.position.set(0, 0.02, 0.04);
        turretPitchPivot.add(lampHousing);
        lampGeo.dispose();

        // Inner glowing halogen reflector + outer protective glass lens
        const reflectorGeo = new THREE.CylinderGeometry(drumRadius * 0.84, drumRadius * 0.84, 0.024, 16);
        const reflector = markNamedPart(makeMesh('turret_searchlight_core', reflectorGeo, matSearchlight, false));
        reflector.rotation.x = Math.PI * 0.5;
        reflector.position.set(0, 0.02, 0.04 + drumLen * 0.43);
        turretPitchPivot.add(reflector);
        reflectorGeo.dispose();

        const lensGeo = new THREE.CylinderGeometry(drumRadius * 0.88, drumRadius * 0.88, 0.014, 16);
        const lens = makeMesh('turret_searchlight_lens', lensGeo, matGlass, false);
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(0, 0.02, 0.04 + drumLen * 0.48);
        turretPitchPivot.add(lens);
        lensGeo.dispose();

        // Hazard stripe band on top of searchlight housing
        const hoodTrim = makeMesh('searchlight_hood_trim', makeRoundedBox(drumRadius * 1.1, 0.032, drumLen * 0.56, 0.008, 1, 2.5), matHazard);
        hoodTrim.position.set(0, 0.02 + drumRadius + 0.008, 0.04);
        turretPitchPivot.add(hoodTrim);

        if (turretLoadout === 'searchlight_cannon') {
            // Twin side-mounted security auto-cannon pods + barrels
            const barrelGeo = makeLatheProfile([
                [0, 0], [0.026, 0], [0.026, 0.24], [0.034, 0.25], [0.034, 0.30], [0.022, 0.30], [0, 0.28]
            ], 10, null, 28);
            const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.11, 0.20, 0.012, 1, 2.5));
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const px = sgn * (L.rTrunnionSpan + 0.068);
                const pod = markNamedPart(makeMesh(`turret_cannon_pod_${tag}`, podGeo, matDarkMetal));
                pod.position.set(px, 0.01, 0.02);
                turretPitchPivot.add(pod);

                const barrel = markNamedPart(makeMesh(`turret_cannon_barrel_${tag}`, barrelGeo, matSteel));
                barrel.rotation.x = Math.PI * 0.5;
                barrel.position.set(px, 0.01, 0.11);
                turretPitchPivot.add(barrel);
            }
            barrelGeo.dispose();
            podGeo.dispose();
            addSocket('turret_muzzle', turretPitchPivot, [0, 0.01, 0.42], [0, 0, 0], { accepts: ['vfx_muzzle'] });
        } else {
            // Heavy searchlight side cooling fins & dual top grab handles
            const finGeo = makeRoundedBox(0.038, 0.14, 0.18, 0.008, 1, 2.5);
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const fin = makeMesh(`searchlight_heatsink_${tag}`, finGeo, matDarkMetal);
                fin.position.set(sgn * (drumRadius + 0.014), 0.02, 0.02);
                turretPitchPivot.add(fin);
            }
            finGeo.dispose();
            addSocket('turret_muzzle', turretPitchPivot, [0, 0.02, 0.04 + drumLen * 0.52], [0, 0, 0], { accepts: ['vfx_muzzle'] });
        }
    }

    // 5. Front Sector Stencil Plaque (+Z flat face) & Asymmetric CCTV Camera (-X front wing)
    const apothemBastion = L.rBastion * Math.cos(Math.PI / 8);
    const plaque = markNamedPart(makeMesh('bastion_sector_plaque', makeRoundedBox(0.46, 0.24, 0.040, 0.008, 1, 2.5), matDarkMetal));
    plaque.position.set(0, 1.56, L.bastionZ + apothemBastion + 0.006);
    animGroup.add(plaque);
    mountSurfaceDecal('decal_sector_plate', plaque, decalSector, [0.43, 0.21], { face: '+z', surfaceOffset: 0.0045 });

    // Asymmetric front-right CCTV security camera mounted on the -X wall wing
    const camMountPos = [-0.78, L.wallH - 0.48, L.wallD * 0.5];
    const camTipPos = [-0.78, L.wallH - 0.54, L.wallD * 0.5 + 0.20];
    const camWallPlate = makeMesh('cctv_wall_plate', makeRoundedBox(0.10, 0.14, 0.032, 0.008, 1, 2.4), matDarkMetal);
    camWallPlate.position.set(camMountPos[0], camMountPos[1], camMountPos[2] + 0.010);
    animGroup.add(camWallPlate);
    makeStrutBetween('cctv_arm', camMountPos, camTipPos, 0.018, matSteel, { embed: 0.015, parent: animGroup });

    const camBody = markNamedPart(makeMesh('cctv_camera_body', makeRoundedBox(0.11, 0.095, 0.18, 0.016, 1, 2.5), matSteel));
    camBody.position.set(camTipPos[0], camTipPos[1] - 0.02, camTipPos[2] + 0.05);
    camBody.rotation.set(0.22, -0.28, 0);
    animGroup.add(camBody);

    const camLed = makeMesh('cctv_status_led', new THREE.SphereGeometry(0.016, 8, 6), matBeacon, false);
    camLed.position.set(camTipPos[0] - 0.02, camTipPos[1] - 0.025, camTipPos[2] + 0.135);
    animGroup.add(camLed);

    // 6. Asymmetric Lockdown Strobe Beacon + Whip Antenna (+X rear wall cornice, safely outside turret yaw sweep)
    const beaconBaseX = 0.78;
    const beaconBaseZ = -0.10;
    const beaconPedestal = markNamedPart(makeMesh('lockdown_beacon_base', makeRoundedBox(0.14, 0.12, 0.14, 0.014, 1, 2.5), matDarkMetal));
    beaconPedestal.position.set(beaconBaseX, L.wallH + 0.05, beaconBaseZ);
    animGroup.add(beaconPedestal);

    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [0.052, 0], [0.052, 0.07], [0.042, 0.105], [0.02, 0.122], [0, 0.126]
    ], 12, null, 28);
    const beaconDome = markNamedPart(makeMesh('lockdown_beacon_dome', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(beaconBaseX, L.wallH + 0.105, beaconBaseZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const whipAntenna = makeMesh('comms_whip_antenna', makeTaperedTube([
        [0, 0, 0], [0.01, 0.36, -0.01], [0.02, 0.72, -0.02]
    ], [0.016, 0.010, 0.005], 8, 6), matSteel);
    whipAntenna.position.set(0.86, L.wallH - 0.02, -0.14);
    animGroup.add(whipAntenna);

    // 7. Back-3/4 Polish: Steel Service Ladder, Junction Box & Vertical Power Conduit (-Z rear face)
    const rearFaceZ = L.bastionZ - apothemBastion;
    const ladderTopY = L.deckY - 0.06;
    const ladderRailZ = rearFaceZ - 0.095;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * 0.15;
        makeStrutBetween(`service_ladder_rail_${tag}`, [railX, 0.06, ladderRailZ], [railX, ladderTopY, ladderRailZ], 0.018, matDarkMetal, { embed: 0.012, parent: animGroup });
        for (const by of [0.42, 1.38, ladderTopY - 0.18]) {
            makeStrutBetween(`ladder_standoff_${tag}_${Math.round(by * 10)}`, [railX, by, rearFaceZ + 0.04], [railX, by, ladderRailZ], 0.014, matDarkMetal, { embed: 0.012, parent: animGroup });
        }
    }
    const rungCount = Math.max(6, Math.round((ladderTopY - 0.24) / 0.34));
    for (let i = 0; i < rungCount; i++) {
        const ry = 0.28 + i * ((ladderTopY - 0.42) / Math.max(1, rungCount - 1));
        makeStrutBetween(`service_ladder_rung_${i + 1}`, [-0.15, ry, ladderRailZ], [0.15, ry, ladderRailZ], 0.013, matSteel, { embed: 0.010, parent: animGroup });
    }

    // Rear electrical junction box + voltage decal + armored power conduit pipe
    const jbox = markNamedPart(makeMesh('rear_junction_box', makeRoundedBox(0.28, 0.34, 0.14, 0.014, 1, 2.5), matArmor));
    jbox.position.set(0.74, 1.24, -L.wallD * 0.5 - 0.055);
    animGroup.add(jbox);
    mountSurfaceDecal('decal_voltage_plate', jbox, decalVoltage, [0.22, 0.22], { face: '-z', surfaceOffset: 0.0045 });

    const conduitPipe = markNamedPart(makeMesh('rear_power_conduit', makeTaperedTube([
        [0.74, 1.38, -L.wallD * 0.5 - 0.04],
        [0.74, L.wallH - 0.30, -L.wallD * 0.5 - 0.04],
        [0.52, L.wallH - 0.22, rearFaceZ - 0.04],
        [0.42, L.deckY + 0.06, rearFaceZ + 0.04]
    ], 0.022, 12, 8), matSteel));
    animGroup.add(conduitPipe);

    // 8. Optional Concertina Razor-Wire Coils on Modular Wall Wings (Strictly Inside |x| <= 0.96m)
    if (hasRazorWire) {
        const coilGeo = new THREE.TorusGeometry(0.115, 0.011, 6, 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postPositions = sgn > 0 ? [0.66, 0.90] : [-0.66, -0.90];
            for (const [pi, px] of postPositions.entries()) {
                makeStrutBetween(`wire_post_base_${tag}_${pi + 1}`, [px, L.wallH - 0.02, 0.02], [px, L.wallH + 0.22, 0.02], 0.014, matDarkMetal, { embed: 0.015, parent: animGroup });
                makeStrutBetween(`wire_post_arm_f_${tag}_${pi + 1}`, [px, L.wallH + 0.14, 0.02], [px, L.wallH + 0.28, 0.12], 0.011, matDarkMetal, { embed: 0.010, parent: animGroup });
                makeStrutBetween(`wire_post_arm_b_${tag}_${pi + 1}`, [px, L.wallH + 0.14, 0.02], [px, L.wallH + 0.28, -0.08], 0.011, matDarkMetal, { embed: 0.010, parent: animGroup });
            }
            for (let ci = 0; ci < 4; ci++) {
                const cx = sgn * (0.64 + ci * 0.09);
                const coil = makeMesh(`razor_wire_coil_${tag}_${ci + 1}`, coilGeo, matSteel);
                coil.position.set(cx, L.wallH + 0.21, 0.02);
                coil.rotation.set(0.22, 0.45 * sgn, 0.18);
                animGroup.add(coil);
            }
        }
        coilGeo.dispose();
    }

    rivetGeo.dispose();

    // 9. Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, 1.56, L.bastionZ + apothemBastion + 0.03], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([bastionDrum, watchParapet, watchCupola], {
        name: 'col_bastion_tower', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(animGroup, {
        name: 'col_wall_envelope', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}