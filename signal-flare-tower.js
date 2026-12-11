// Asset: signal_flare_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Role: Rotary signal flare watchtower with stepped concrete plinth, tapered armored shaft,
// cantilevered observation deck, and 360-degree elevated flare mortar + spinning Fresnel beacon.

export const meta = {
    id: 'signal_flare_tower',
    name: 'Signal Flare Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'beacon_signal', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'signal', 'flare', 'beacon', 'watchtower', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'ranger_olive', 'arctic_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.8, step: 0.3 },
        hasSolarAndMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Amber Tower', values: { colorway: 'hazard_amber', accentColor: '', towerHeight: 4.8, hasSolarAndMast: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost', values: { colorway: 'ranger_olive', accentColor: '', towerHeight: 4.0, hasSolarAndMast: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arctic Relay Spire', values: { colorway: 'arctic_rescue', accentColor: '', towerHeight: 5.8, hasSolarAndMast: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Flare Alert', values: { colorway: 'hazard_amber', accentColor: '#FF5A1F', towerHeight: 5.1, hasSolarAndMast: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Field Tower', values: { colorway: 'ranger_olive', accentColor: '#00E5FF', towerHeight: 4.5, hasSolarAndMast: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['radar_relay_bunker', 'flare_ammo_crate', 'tactical_barricade_wall', 'watchtower_spotter_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'ranger_olive', 'arctic_rescue'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.0, 5.8, 4.8);
    const hasSolarAndMast = options.hasSolarAndMast !== undefined ? Boolean(options.hasSolarAndMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSolarAndMast, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { armor: '#D98A2B', trim: '#3D444E', concrete: '#7D848E', steel: '#B4C0CC', brass: '#D4A24C', flare: '#D93B3B', glow: '#FF8C24' },
        ranger_olive: { armor: '#4E6B4A', trim: '#383F44', concrete: '#757B82', steel: '#AEB9C4', brass: '#CFA04A', flare: '#E04B2F', glow: '#FFB02E' },
        arctic_rescue: { armor: '#DCE4EC', trim: '#C93B4B', concrete: '#8B95A1', steel: '#BAC7D4', brass: '#D8A64E', flare: '#E64632', glow: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftH = (towerHeight - 1.65) * S;
    const plinthH = 0.28 * S;
    const collarH = 0.18 * S;
    const shaftBotY = plinthH + collarH - 0.04 * S;
    const deckY = shaftBotY + shaftH;
    const deckThick = 0.20 * S;
    const railH = 0.44 * S;
    const pedestalH = 0.56 * S;
    const yawPivotY = deckY + deckThick * 0.5 + pedestalH;

    const L = strictLayout({
        S,
        plinthW: 2.75 * S, plinthD: 2.75 * S, plinthH,
        collarW: 2.25 * S, collarD: 2.25 * S, collarH,
        shaftBotW: 1.56 * S, shaftBotD: 1.56 * S, shaftH, shaftBotY, shaftTaper: 0.78,
        deckW: 2.38 * S, deckD: 2.38 * S, deckY, deckThick, railH,
        pedestalRBot: 0.62 * S, pedestalRTop: 0.50 * S, pedestalH,
        yawPivotY,
        housingW: 1.02 * S, housingH: 0.56 * S, housingD: 1.08 * S,
        trunnionLocalY: 0.42 * S,
        trunnionHalfW: 0.34 * S,
        beaconLocalY: 0.62 * S,
        beaconCapTopY: 1.12 * S,
        muzzleTipZ: 1.24 * S,
        recoilStroke: 0.22 * S
    });

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tower_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.10, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.14
    });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlare = makeMat('mat_flare_shell', 'cloth_accent', {
        color: pal.flare, roughness: 0.44, metalness: 0.08
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#BCE6FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_signal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_tower_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2A922';
        ctx2d.fillRect(0, 0, w, 58);
        ctx2d.fillRect(0, h - 58, w, 58);
        ctx2d.fillStyle = '#232830';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 68, 0);
            ctx2d.lineTo(i * 68 + 34, 0);
            ctx2d.lineTo(i * 68 + 14, 58);
            ctx2d.lineTo(i * 68 - 20, 58);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 68, h - 58);
            ctx2d.lineTo(i * 68 + 34, h - 58);
            ctx2d.lineTo(i * 68 + 14, h);
            ctx2d.lineTo(i * 68 - 20, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#F2A922';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, 92, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF6B2B';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.62, h * 0.54);
        ctx2d.lineTo(w * 0.38, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF2D6';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLARE-01', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });

    const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#1E242B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 12;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F4EFE4';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D93B3B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.66, -Math.PI * 0.15, Math.PI * 0.35);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#242930';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.48, cy - r * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D93B3B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_armor) matByName.mat_tower_armor.color.set(p.armor);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_concrete) matByName.mat_tower_concrete.color.set(p.concrete);
        if (matByName.mat_flare_shell) matByName.mat_flare_shell.color.set(p.flare);
        if (matByName.mat_signal_glow) {
            matByName.mat_signal_glow.color.set(g);
            setDayEmissive(matByName.mat_signal_glow, g, 0.28);
            setNightEmissive(matByName.mat_signal_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Plinth, Collar & Corner Buttresses ----
    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = markNamedPart(makeMesh('tower_plinth_collar', makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.06 * S, 2, 2.4, 0.92), matConcrete));
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthCollar);

    const frontStep = makeMesh('tower_front_step', makeRoundedBox(0.92 * S, 0.14 * S, 0.36 * S, 0.03 * S, 2, 2.4), matTrim);
    frontStep.position.set(0, L.plinthH + 0.05 * S, L.collarD * 0.5 + 0.04 * S);
    animGroup.add(frontStep);

    const buttressPts = [
        [0, 0],
        [0.44 * S, 0],
        [0.34 * S, 0.24 * S],
        [0.10 * S, 0.96 * S],
        [0, 0.96 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.22 * S, 0.024 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    for (const [bi, sx, sz, ry] of [
        ['fl', 1, 1, Math.PI * 0.25],
        ['fr', -1, 1, -Math.PI * 0.25],
        ['bl', 1, -1, Math.PI * 0.75],
        ['br', -1, -1, -Math.PI * 0.75]
    ]) {
        const b = makeMesh(`tower_buttress_${bi}`, buttressGeo, matConcrete);
        b.position.set(sx * (L.shaftBotW * 0.44), L.plinthH + L.collarH - 0.06 * S, sz * (L.shaftBotD * 0.44));
        b.rotation.y = ry;
        animGroup.add(b);
    }
    buttressGeo.dispose();

    // ---- 2. Tapered Armored Tower Shaft & Recessed Hatches ----
    const evalShaftHalfW = (y) => L.shaftBotW * 0.5 * (1 - (1 - L.shaftTaper) * clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0));
    const evalShaftHalfD = (y) => L.shaftBotD * 0.5 * (1 - (1 - L.shaftTaper) * clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0));

    const shaftMesh = markNamedPart(makeMesh(
        'tower_armored_shaft',
        makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotD, 0.07 * S, 2, 2.4, L.shaftTaper),
        matArmor
    ));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const midBandY = L.shaftBotY + L.shaftH * 0.56;
    const midHalfW = evalShaftHalfW(midBandY);
    const midHalfD = evalShaftHalfD(midBandY);
    const midBand = markNamedPart(makeMesh(
        'tower_mid_collar_band',
        bakeConvexEdgeHighlight(makeRoundedBox(midHalfW * 2 + 0.16 * S, 0.24 * S, midHalfD * 2 + 0.16 * S, 0.04 * S, 2, 2.45)),
        matTrim
    ));
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);

    // Front recessed service hatch strictly proud of tapered +Z wall
    const hatchH = 0.94 * S;
    const hatchW = 0.76 * S;
    const hatchD = 0.16 * S;
    const hatchRecess = 0.08 * S;
    const hatchBotY = L.shaftBotY + 0.26 * S;
    const hatchCenterY = hatchBotY + hatchH * 0.5;
    const zWallAtHatchBot = evalShaftHalfD(hatchBotY);
    const hatchCenterZ = zWallAtHatchBot + hatchD * 0.5 - (hatchD - hatchRecess) + 0.025 * S;
    const hatchMesh = markNamedPart(makeMesh(
        'tower_service_hatch',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, hatchRecess, 0.02 * S),
        matTrim
    ));
    hatchMesh.position.set(0, hatchCenterY, hatchCenterZ);
    animGroup.add(hatchMesh);

    const hatchHandle = makeMesh('hatch_handle_bar', makeRoundedBox(0.06 * S, 0.24 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBrass);
    hatchHandle.position.set(hatchW * 0.26, hatchCenterY, hatchCenterZ + hatchD * 0.5 + 0.01 * S);
    animGroup.add(hatchHandle);

    mountSurfaceDecal('tower_hazard_emblem', hatchMesh, matHazardDecal, [hatchW * 0.72, hatchH * 0.72], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Side recessed ventilation louvers (+X and -X)
    const ventY = L.shaftBotY + L.shaftH * 0.78;
    const xWallAtVentBot = evalShaftHalfW(ventY - 0.24 * S);
    const ventD = 0.12 * S;
    const ventRecess = 0.06 * S;
    for (const [sideTag, sgn, axisFace] of [['l', 1, '+x'], ['r', -1, '-x']]) {
        const vent = makeMesh(
            `tower_side_vent_${sideTag}`,
            makeRecessedPanel(ventD, 0.46 * S, 0.56 * S, 0.06 * S, ventRecess, 0.016 * S, { upAxis: axisFace }),
            matTrim
        );
        vent.position.set(sgn * (xWallAtVentBot + ventD * 0.5 - (ventD - ventRecess) + 0.02 * S), ventY, 0);
        animGroup.add(vent);
    }

    // Back-3/4 detail (-Z): Steel access ladder + rear junction box
    const ladTopZ = -(evalShaftHalfD(L.deckY) + 0.16 * S);
    const ladBotZ = -(evalShaftHalfD(L.shaftBotY) + 0.16 * S);
    const ladHalfX = 0.22 * S;
    for (const [rt, sx] of [['l', 1], ['r', -1]]) {
        makeStrutBetween(`ladder_rail_${rt}`, [sx * ladHalfX, L.plinthH + L.collarH - 0.04 * S, ladBotZ], [sx * ladHalfX, L.deckY + 0.04 * S, ladTopZ], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.5) / rungCount;
        const ry = (L.plinthH + L.collarH) + u * (L.deckY - (L.plinthH + L.collarH) - 0.12 * S);
        const rz = ladBotZ + u * (ladTopZ - ladBotZ);
        makeStrutBetween(`ladder_rung_${r + 1}`, [-ladHalfX, ry, rz], [ladHalfX, ry, rz], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }
    const rearBoxY = L.shaftBotY + 0.55 * S;
    const rearBox = makeMesh('rear_junction_box', makeRoundedBox(0.42 * S, 0.48 * S, 0.18 * S, 0.03 * S, 2, 2.4), matTrim);
    rearBox.position.set(0.42 * S, rearBoxY, -(evalShaftHalfD(rearBoxY) + 0.07 * S));
    animGroup.add(rearBox);

    // ---- 3. Optional Asymmetric Hero Attachments (Strictly Below yawPivotY for 360° Clearance) ----
    if (hasSolarAndMast) {
        // Right-side (-X) cantilevered battery & solar relay pod (top stays well below deckY)
        const cabY = L.shaftBotY + L.shaftH * 0.42;
        const cabX = -(evalShaftHalfW(cabY) + 0.28 * S);
        const relayCab = markNamedPart(makeMesh('side_relay_cabinet', makeRoundedBox(0.42 * S, 0.68 * S, 0.56 * S, 0.04 * S, 2, 2.4), matTrim));
        relayCab.position.set(cabX, cabY, 0.04 * S);
        animGroup.add(relayCab);

        const relayLed = makeMesh('relay_status_led', makeRoundedBox(0.06 * S, 0.12 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
        relayLed.position.set(cabX - 0.19 * S, cabY + 0.18 * S, 0.18 * S);
        animGroup.add(relayLed);

        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`relay_brace_${dz > 0 ? 'f' : 'b'}`, [-(evalShaftHalfW(cabY - 0.42 * S) - 0.04 * S), cabY - 0.42 * S, 0.04 * S + dz], [cabX - 0.08 * S, cabY - 0.30 * S, 0.04 * S + dz], 0.026 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        }

        const matSolarDecal = makeCanvasDecal('mat_solar_panel_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#18365A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#62A8E5';
            ctx2d.lineWidth = 4;
            for (let gx = 1; gx < 4; gx++) {
                ctx2d.beginPath(); ctx2d.moveTo((w / 4) * gx, 0); ctx2d.lineTo((w / 4) * gx, h); ctx2d.stroke();
            }
            for (let gy = 1; gy < 6; gy++) {
                ctx2d.beginPath(); ctx2d.moveTo(0, (h / 6) * gy); ctx2d.lineTo(w, (h / 6) * gy); ctx2d.stroke();
            }
        }, { width: 256, height: 256, roughness: 0.24, metalness: 0.28, transparent: false });

        const solarPanel = markNamedPart(makeMesh('side_solar_panel', makeRoundedBox(0.66 * S, 0.06 * S, 0.54 * S, 0.016 * S, 2, 2.5), matSteel));
        solarPanel.position.set(cabX - 0.12 * S, cabY + 0.46 * S, 0.04 * S);
        solarPanel.rotation.z = 0.42;
        animGroup.add(solarPanel);
        mountSurfaceDecal('solar_cell_grid', solarPanel, matSolarDecal, [0.58 * S, 0.46 * S], {
            face: '+y', surfaceOffset: 0.005 * S, parent: animGroup
        });
        makeStrutBetween('solar_mount_post', [cabX, cabY + 0.30 * S, 0.04 * S], [cabX - 0.10 * S, cabY + 0.44 * S, 0.04 * S], 0.032 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

        // Left-side (+X) plinth-clamped spare flare canister crate + 3 chunky flare shells
        const crateX = L.plinthW * 0.5 - 0.34 * S;
        const crateZ = 0.32 * S;
        const flareCrate = markNamedPart(makeMesh('spare_flare_crate', makeRecessedPanel(0.46 * S, 0.34 * S, 0.62 * S, 0.05 * S, 0.20 * S, 0.018 * S, { upAxis: '+y' }), matTrim));
        flareCrate.position.set(crateX, L.plinthH + 0.16 * S, crateZ);
        animGroup.add(flareCrate);

        const flareGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.055 * S, 0.28 * S], [0.048 * S, 0.34 * S], [0.022 * S, 0.38 * S], [0, 0.38 * S]
        ], 10);
        for (let fi = 0; fi < 3; fi++) {
            const fShell = makeMesh(`spare_flare_shell_${fi + 1}`, flareGeo, matFlare);
            fShell.position.set(crateX + (fi === 1 ? 0.05 * S : -0.05 * S), L.plinthH + 0.12 * S, crateZ + (fi - 1) * 0.14 * S);
            fShell.rotation.z = (fi - 1) * 0.08;
            animGroup.add(fShell);
        }
        flareGeo.dispose();

        // Low-profile side comms transceiver whip on +X shaft (strictly below deckY - 0.08*S)
        const mastBaseY = L.shaftBotY + L.shaftH * 0.50;
        const mastX = evalShaftHalfW(mastBaseY) + 0.18 * S;
        makeStrutBetween('comms_bracket_arm', [evalShaftHalfW(mastBaseY) - 0.04 * S, mastBaseY, -0.18 * S], [mastX, mastBaseY, -0.18 * S], 0.028 * S, matSteel, { parent: animGroup, embed: 0.025 * S });
        const commsPod = makeMesh('comms_transceiver_pod', makeRoundedBox(0.18 * S, 0.26 * S, 0.22 * S, 0.03 * S, 2, 2.4), matArmor);
        commsPod.position.set(mastX, mastBaseY, -0.18 * S);
        animGroup.add(commsPod);
        makeStrutBetween('comms_lower_whip', [mastX, mastBaseY + 0.10 * S, -0.18 * S], [mastX, L.deckY - 0.14 * S, -0.18 * S], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 4. Cantilevered Observation Deck, Gussets & Safety Guardrails ----
    const deckSlab = markNamedPart(makeMesh('signal_deck_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.05 * S, 2, 2.4)), matTrim));
    deckSlab.position.set(0, L.deckY, 0);
    animGroup.add(deckSlab);

    const deckTopPlate = makeMesh('signal_deck_plate', makeRoundedBox(L.deckW - 0.16 * S, 0.05 * S, L.deckD - 0.16 * S, 0.02 * S, 2, 2.5), matSteel);
    deckTopPlate.position.set(0, L.deckY + L.deckThick * 0.5 + 0.015 * S, 0);
    animGroup.add(deckTopPlate);

    const gussetTopY = L.deckY - L.deckThick * 0.45;
    const gussetBotY = L.deckY - 0.68 * S;
    for (const [gi, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        makeStrutBetween(
            `deck_gusset_${gi}`,
            [sx * (evalShaftHalfW(gussetBotY) - 0.04 * S), gussetBotY, sz * (evalShaftHalfD(gussetBotY) - 0.04 * S)],
            [sx * (L.deckW * 0.43), gussetTopY, sz * (L.deckD * 0.43)],
            0.048 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const railX = L.deckW * 0.46;
    const railZ = L.deckD * 0.46;
    const railBotY = L.deckY + L.deckThick * 0.5;
    const railTopY = railBotY + L.railH;
    const markerGeo = makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.025 * S, 2, 2.3);
    for (const [pi, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        makeStrutBetween(`deck_post_${pi}`, [sx * railX, railBotY - 0.02 * S, sz * railZ], [sx * railX, railTopY, sz * railZ], 0.032 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        const mk = makeMesh(`deck_marker_${pi}`, markerGeo, matGlow, false);
        mk.position.set(sx * railX, railTopY + 0.045 * S, sz * railZ);
        animGroup.add(mk);
    }
    markerGeo.dispose();

    // Top and mid guardrails (front, left, right closed; rear -Z has ladder entry gap)
    const railLevels = [['top', railTopY - 0.03 * S], ['mid', railBotY + L.railH * 0.52]];
    for (const [lvl, ry] of railLevels) {
        makeStrutBetween(`guardrail_front_${lvl}`, [-railX, ry, railZ], [railX, ry, railZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`guardrail_left_${lvl}`, [railX, ry, -railZ], [railX, ry, railZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`guardrail_right_${lvl}`, [-railX, ry, -railZ], [-railX, ry, railZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`guardrail_rear_l_${lvl}`, [0.34 * S, ry, -railZ], [railX, ry, -railZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`guardrail_rear_r_${lvl}`, [-railX, ry, -railZ], [-0.34 * S, ry, -railZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }
    // Vertical balusters bridging lower rails cleanly to deck
    for (const [bi, bx, bz] of [
        ['f1', -0.45 * S, railZ], ['f2', 0.45 * S, railZ],
        ['l1', railX, 0], ['r1', -railX, 0],
        ['bl', 0.34 * S, -railZ], ['br', -0.34 * S, -railZ]
    ]) {
        makeStrutBetween(`deck_baluster_${bi}`, [bx, railBotY - 0.02 * S, bz], [bx, railTopY - 0.03 * S, bz], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    // Elevated central turret pedestal so yawPivotY clears guardrails by >= 0.12*S
    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.pedestalRBot, 0],
        [L.pedestalRBot, 0.10 * S],
        [L.pedestalRTop + 0.06 * S, 0.18 * S],
        [L.pedestalRTop, L.pedestalH - 0.08 * S],
        [L.pedestalRTop + 0.04 * S, L.pedestalH - 0.04 * S],
        [L.pedestalRTop + 0.04 * S, L.pedestalH],
        [0, L.pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('turret_pedestal', pedGeo, matArmor));
    pedestal.position.set(0, railBotY - 0.02 * S, 0);
    animGroup.add(pedestal);

    // ---- 5. Articulated Rotary Signal Flare Launcher & Spinning Fresnel Beacon ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.04 * S], [0.54 * S, -0.04 * S], [0.56 * S, 0.03 * S], [0.54 * S, 0.10 * S], [0, 0.10 * S]
    ], 18);
    const slewRing = makeMesh('turret_slew_ring', slewRingGeo, matSteel);
    turretYawPivot.add(slewRing);

    const turretHousing = markNamedPart(makeMesh('turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.07 * S, 2, 2.35)), matArmor));
    turretHousing.position.set(0, 0.30 * S, -0.06 * S);
    turretYawPivot.add(turretHousing);

    // Twin side trunnion cheeks supporting barrel_pitch_pivot
    const cheekPts = [
        [-0.24 * S, 0],
        [0.24 * S, 0],
        [0.18 * S, 0.42 * S],
        [-0.14 * S, 0.42 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.12 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.025 * S }));
    for (const [ct, sx] of [['l', 1], ['r', -1]]) {
        const ch = makeMesh(`trunnion_cheek_${ct}`, cheekGeo, matTrim);
        ch.position.set(sx * L.trunnionHalfW, 0.14 * S, 0.08 * S);
        turretYawPivot.add(ch);
    }
    cheekGeo.dispose();

    // Rear flare-magazine rotary drum (with circular pressure gauge decal on +X end cap)
    const rDrum = 0.28 * S;
    const drumGeo = makeLatheProfile([
        [0, -0.34 * S], [rDrum, -0.34 * S], [rDrum, 0.34 * S], [0, 0.34 * S]
    ], 16);
    const magDrum = markNamedPart(makeMesh('turret_mag_drum', drumGeo, matTrim));
    magDrum.position.set(0, 0.32 * S, -0.62 * S);
    magDrum.rotation.z = -Math.PI * 0.5;
    turretYawPivot.add(magDrum);

    mountSurfaceDecal('turret_pressure_gauge', magDrum, matGaugeDecal, [rDrum * 1.52, rDrum * 1.52], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // Top-mounted spinning Fresnel warning beacon (rotor_pivot under turret_yaw_pivot)
    const beaconBase = makeMesh('beacon_mount_collar', makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.28 * S, 0.08 * S], [0.23 * S, 0.12 * S], [0, 0.12 * S]
    ], 14), matBrass);
    beaconBase.position.set(0, L.beaconLocalY - 0.06 * S, -0.20 * S);
    turretYawPivot.add(beaconBase);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.beaconLocalY + 0.04 * S, -0.20 * S], {
        role: 'beacon_rotor', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const beaconCore = markNamedPart(makeMesh('beacon_lamp_core', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.13 * S, 0.16 * S], [0.10 * S, 0.32 * S], [0, 0.34 * S]
    ], 12), matGlow, false));
    rotorPivot.add(beaconCore);

    const reflector = makeMesh('beacon_reflector_shield', makeRoundedBox(0.22 * S, 0.28 * S, 0.05 * S, 0.015 * S, 2, 2.5), matBrass);
    reflector.position.set(0, 0.16 * S, -0.11 * S);
    rotorPivot.add(reflector);

    const rDome = 0.22 * S;
    const beaconDome = markNamedPart(makeMesh('beacon_glass_dome', makeLatheProfile([
        [0, 0], [rDome, 0], [rDome, 0.30 * S], [rDome * 0.72, 0.40 * S], [0, 0.42 * S]
    ], 16), matGlass, false));
    beaconDome.position.set(0, L.beaconLocalY + 0.04 * S, -0.20 * S);
    turretYawPivot.add(beaconDome);

    const beaconCap = makeMesh('beacon_top_cap', makeLatheProfile([
        [0, 0], [0.25 * S, 0], [0.24 * S, 0.06 * S], [0.14 * S, 0.10 * S], [0, 0.12 * S]
    ], 14), matBrass);
    beaconCap.position.set(0, L.beaconLocalY + 0.40 * S, -0.20 * S);
    turretYawPivot.add(beaconCap);

    for (let ci = 0; ci < 4; ci++) {
        const ang = (ci + 0.5) * Math.PI * 0.5;
        const cx = Math.cos(ang) * (rDome + 0.03 * S);
        const cz = -0.20 * S + Math.sin(ang) * (rDome + 0.03 * S);
        makeStrutBetween(`beacon_cage_bar_${ci + 1}`, [cx, L.beaconLocalY + 0.02 * S, cz], [cx * 0.92, L.beaconLocalY + 0.42 * S, -0.20 * S + Math.sin(ang) * (rDome + 0.01 * S)], 0.016 * S, matSteel, { parent: turretYawPivot, embed: 0.015 * S });
    }

    // Pitch & Recoil Signal Flare Mortar Assembly (zeroed pivot + offset group for heroic 24-deg skyward aim)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0.08 * S], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 28] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-0.42, 0, 0] });

    const breechCradle = markNamedPart(makeMesh('flare_breech_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.40 * S, 0.54 * S, 0.05 * S, 2, 2.4)), matTrim));
    breechCradle.position.set(0, 0, 0.06 * S);
    barrelPitchOffset.add(breechCradle);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0.16 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Main mortar tube along +Z (rotate LatheProfile +Y -> +Z via rotation.x = Math.PI * 0.5)
    const rBarrel = 0.16 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [rBarrel * 1.18, 0],
        [rBarrel * 1.18, 0.24 * S],
        [rBarrel, 0.30 * S],
        [rBarrel * 0.94, 0.96 * S],
        [rBarrel * 1.32, 1.04 * S],
        [rBarrel * 1.38, 1.20 * S],
        [rBarrel * 1.06, 1.24 * S],
        [0, 1.24 * S]
    ], 16);
    const flareBarrel = markNamedPart(makeMesh('flare_mortar_barrel', barrelGeo, matSteel));
    flareBarrel.rotation.x = Math.PI * 0.5;
    recoilPivot.add(flareBarrel);

    const coolingCollar = makeMesh('barrel_cooling_collar', bakeConvexEdgeHighlight(makeRoundedBox(rBarrel * 2.4, rBarrel * 2.4, 0.36 * S, 0.04 * S, 2, 2.4)), matArmor);
    coolingCollar.position.set(0, 0, 0.52 * S);
    recoilPivot.add(coolingCollar);

    const muzzleGlow = makeMesh('flare_muzzle_throat', makeLatheProfile([
        [0, 0], [rBarrel * 0.88, 0], [rBarrel * 0.88, 0.05 * S], [0, 0.05 * S]
    ], 14), matGlow, false);
    muzzleGlow.position.set(0, 0, L.muzzleTipZ - 0.03 * S);
    muzzleGlow.rotation.x = Math.PI * 0.5;
    recoilPivot.add(muzzleGlow);

    for (const [st, sx] of [['l', 1], ['r', -1]]) {
        const sightFin = makeMesh(`barrel_sight_fin_${st}`, makeRoundedBox(0.04 * S, 0.16 * S, 0.32 * S, 0.012 * S, 1, 2.5), matBrass);
        sightFin.position.set(sx * (rBarrel * 1.18), 0.12 * S, 0.84 * S);
        recoilPivot.add(sightFin);
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', turretYawPivot, [0, L.beaconCapTopY, -0.20 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleTipZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinth, shaftMesh, deckSlab], { name: 'col_tower_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretHousing, flareBarrel, beaconDome], { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}