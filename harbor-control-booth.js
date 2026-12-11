// Asset: harbor_control_booth | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Maritime harbor traffic control booth with canted panoramic watch cabin, interior radar console, recessed hatch, and rotating rooftop marine scanner.

export const meta = {
    id: 'harbor_control_booth',
    name: 'Harbor Control Booth',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'rotary_radar', 'equippable_sockets'],
    sceneTags: ['harbor', 'port', 'control_booth', 'maritime', 'dock', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maritime_navy', options: ['maritime_navy', 'coastguard_orange', 'harbor_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothWidth: { type: 'number', group: 'proportion', default: 3.0, min: 2.5, max: 3.6, step: 0.2 },
        hasRadarAndMast: { type: 'boolean', group: 'structure', default: true },
        hasDockAccessories: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Maritime Navy Booth', values: { colorway: 'maritime_navy', accentColor: '', boothWidth: 3.0, hasRadarAndMast: true, hasDockAccessories: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pier Post', values: { colorway: 'harbor_industrial', accentColor: '', boothWidth: 2.5, hasRadarAndMast: false, hasDockAccessories: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Port Control', values: { colorway: 'coastguard_orange', accentColor: '', boothWidth: 3.6, hasRadarAndMast: true, hasDockAccessories: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Harbor', values: { colorway: 'maritime_navy', accentColor: '#00E5FF', boothWidth: 3.2, hasRadarAndMast: true, hasDockAccessories: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coastguard Radar Post', values: { colorway: 'coastguard_orange', accentColor: '#FF9E2C', boothWidth: 3.0, hasRadarAndMast: true, hasDockAccessories: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['harbor_tugboat', 'container_gantry_crane', 'dockside_cargo_container', 'port_navigation_buoy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, attachCenteredSpinMesh, placeOnPlinth,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maritime_navy', 'coastguard_orange', 'harbor_industrial'], 'maritime_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothWidth = clamp(options.boothWidth, 2.5, 3.6, 3.0);
    const hasRadarAndMast = options.hasRadarAndMast !== undefined ? Boolean(options.hasRadarAndMast) : true;
    const hasDockAccessories = options.hasDockAccessories !== undefined ? Boolean(options.hasDockAccessories) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothWidth, hasRadarAndMast, hasDockAccessories, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        maritime_navy: { hull: '#2C4A6E', upper: '#EEF3F7', safety: '#D9483B', steel: '#6C7A89', concrete: '#8E969E', glow: '#FF9E2C', radar: '#00E5FF' },
        coastguard_orange: { hull: '#D4572A', upper: '#F5F6F8', safety: '#1F3A5F', steel: '#5F6C7A', concrete: '#899096', glow: '#FFBE42', radar: '#00E5FF' },
        harbor_industrial: { hull: '#4A5866', upper: '#E4E2DA', safety: '#E09F24', steel: '#7D8790', concrete: '#7D8288', glow: '#FF9E2C', radar: '#34E89E' }
    };
    const pal = PALETTES[colorway] || PALETTES.maritime_navy;
    const glowHex = resolveHex(accentColor, pal.glow);
    const radarHex = resolveHex(accentColor, pal.radar);

    const L = strictLayout({
        S,
        plinthW: (boothWidth + 1.5) * S,
        plinthH: 0.36 * S,
        plinthD: 4.1 * S,
        curbH: 0.16 * S,
        baseW: (boothWidth - 0.18) * S,
        baseH: 1.12 * S,
        baseD: 2.45 * S,
        cabinW: boothWidth * S,
        cabinD: 2.62 * S,
        waistH: 0.56 * S,
        winH: 0.96 * S,
        headerH: 0.22 * S,
        roofW: (boothWidth + 0.78) * S,
        roofH: 0.22 * S,
        roofD: 3.38 * S,
        cantOut: 0.12 * S,
        entryX: -(boothWidth * 0.24) * S,
        radarX: -0.34 * S,
        radarZ: -0.05 * S,
        mastX: (boothWidth * 0.30) * S,
        mastZ: -0.44 * S,
        rMast: 0.042 * S,
        rBeacon: 0.13 * S,
        rBuoy: 0.28 * S,
        rBuoyTube: 0.072 * S
    });

    const matConcrete = makeMat('mat_hcb_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matRubber = makeMat('mat_hcb_rubber', 'secondary_trim', { color: '#2B3038', roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matHull = makeMat('mat_hcb_hull', 'primary_surface', { color: pal.hull, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines' });
    const matUpper = makeMat('mat_hcb_upper', 'secondary_trim', { color: pal.upper, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines' });
    const matSafety = makeMat('mat_hcb_safety', 'cloth_accent', { color: pal.safety, roughness: 0.38, metalness: 0.08 });
    const matSteel = makeMat('mat_hcb_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_hcb_iron', 'metal_hardware', { color: '#343B44', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85 });
    const matRadarBar = makeMat('mat_hcb_radar_bar', 'secondary_trim', { color: pal.upper, roughness: 0.36, metalness: 0.12, aoAxis: 'radial_y' });
    const matGlass = makeMat('mat_hcb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_hcb_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_hcb_cabin_glow', 'emissive_core', {
        color: '#FFF0C4', roughness: 0.18, metalness: 0.04,
        emissive: '#FFBE62', emissiveIntensity: nightMode ? 1.20 : 0.18,
        dayEmissive: '#FFBE62', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFBE62', nightEmissiveIntensity: 1.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maritime_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hcb_hull) matByName.mat_hcb_hull.color.set(p.hull);
        if (matByName.mat_hcb_upper) matByName.mat_hcb_upper.color.set(p.upper);
        if (matByName.mat_hcb_safety) matByName.mat_hcb_safety.color.set(p.safety);
        if (matByName.mat_hcb_steel) matByName.mat_hcb_steel.color.set(p.steel);
        if (matByName.mat_hcb_concrete) matByName.mat_hcb_concrete.color.set(p.concrete);
        if (matByName.mat_hcb_radar_bar) matByName.mat_hcb_radar_bar.color.set(p.upper);
        if (matByName.mat_hcb_beacon) {
            matByName.mat_hcb_beacon.color.set(g);
            setDayEmissive(matByName.mat_hcb_beacon, g, 0.28);
            setNightEmissive(matByName.mat_hcb_beacon, g, 1.65);
        }
        if (matByName.mat_hcb_cabin_glow) {
            setDayEmissive(matByName.mat_hcb_cabin_glow, '#FFBE62', 0.18);
            setNightEmissive(matByName.mat_hcb_cabin_glow, '#FFBE62', 1.20);
        }
    });

    // 1. Concrete Pier Plinth & Dock Bumpers
    const plinthCurb = makeMesh('booth_plinth_curb', makeRoundedBox(L.plinthW + 0.24 * S, L.curbH, L.plinthD + 0.24 * S, 0.05 * S, 2, 2.45), matDarkIron);
    plinthCurb.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(plinthCurb);

    const plinth = markNamedPart(makeMesh('booth_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bumperGeo = makeRoundedBox(0.72 * S, 0.20 * S, 0.16 * S, 0.04 * S, 2, 2.4);
    for (const [bi, bx] of [[-1, -L.plinthW * 0.30], [1, L.plinthW * 0.30]]) {
        const b = makeMesh(`dock_fender_${bi > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
        b.position.set(bx, L.plinthH * 0.56, L.plinthD * 0.5 + 0.06 * S);
        animGroup.add(b);
    }
    bumperGeo.dispose();

    // 2. Elevated Pedestal Base & Safety Dado
    const pedBaseY = L.plinthH - 0.02 * S;
    const pedestal = markNamedPart(makeMesh('booth_pedestal', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.06 * S, 2, 2.45, 0.96), matHull));
    pedestal.position.set(0, pedBaseY + L.baseH * 0.5, -0.25 * S);
    animGroup.add(pedestal);

    const dado = makeMesh('booth_pedestal_dado', makeRoundedBox(L.baseW + 0.06 * S, 0.24 * S, L.baseD + 0.06 * S, 0.04 * S, 2, 2.5), matSafety);
    dado.position.set(0, pedBaseY + 0.24 * S, -0.25 * S);
    animGroup.add(dado);

    const dripY = pedBaseY + L.baseH;
    const dripLedge = makeMesh('booth_drip_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.12 * S, 0.14 * S, L.cabinD + 0.12 * S, 0.03 * S, 2, 2.5)), matDarkIron);
    dripLedge.position.set(0, dripY, -0.25 * S);
    animGroup.add(dripLedge);

    // 3. Recessed Entry Door & External Steel Stairs
    const pedFrontZ = -0.25 * S + L.baseD * 0.5;
    const doorFrame = markNamedPart(makeMesh('booth_entry_frame', makeRecessedPanel(0.92 * S, 1.48 * S, 0.26 * S, 0.09 * S, 0.18 * S, 0.02 * S), matDarkIron));
    doorFrame.position.set(L.entryX, pedBaseY + 0.84 * S, pedFrontZ + 0.08 * S);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('booth_entry_door', makeRoundedBox(0.70 * S, 1.26 * S, 0.06 * S, 0.02 * S, 2, 2.5), matUpper);
    doorLeaf.position.set(L.entryX, pedBaseY + 0.84 * S, pedFrontZ + 0.05 * S);
    animGroup.add(doorLeaf);

    const portholeGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0, 0.05 * S]], 16);
    portholeGeo.rotateX(Math.PI * 0.5);
    const porthole = makeMesh('booth_door_porthole', portholeGeo, matGlass, false);
    porthole.position.set(L.entryX, pedBaseY + 1.10 * S, pedFrontZ + 0.07 * S);
    animGroup.add(porthole);
    portholeGeo.dispose();

    const doorHandle = makeMesh('booth_door_handle', makeRoundedBox(0.14 * S, 0.04 * S, 0.08 * S, 0.012 * S, 1, 2.5), matSteel);
    doorHandle.position.set(L.entryX + 0.22 * S, pedBaseY + 0.78 * S, pedFrontZ + 0.11 * S);
    animGroup.add(doorHandle);

    const landingY = pedBaseY + 0.28 * S;
    const landing = makeMesh('booth_entry_landing', makeRoundedBox(1.12 * S, 0.10 * S, 0.52 * S, 0.02 * S, 2, 2.5), matSteel);
    landing.position.set(L.entryX, landingY, pedFrontZ + 0.30 * S);
    animGroup.add(landing);

    const stepGeo = makeRoundedBox(1.06 * S, 0.07 * S, 0.24 * S, 0.016 * S, 1, 2.5);
    for (let si = 0; si < 3; si++) {
        const sy = L.plinthH + (0.06 + (2 - si) * 0.075) * S;
        const sz = pedFrontZ + (0.58 + si * 0.24) * S;
        const st = makeMesh(`booth_step_${si + 1}`, stepGeo, matSteel);
        st.position.set(L.entryX, sy, sz);
        animGroup.add(st);
    }
    stepGeo.dispose();

    for (const sx of [-1, 1]) {
        const rx = L.entryX + sx * 0.52 * S;
        makeStrutBetween(`stair_stringer_${sx > 0 ? 'l' : 'r'}`, [rx, landingY - 0.02 * S, pedFrontZ + 0.44 * S], [rx, L.plinthH + 0.02 * S, pedFrontZ + 1.14 * S], 0.032 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`stair_post_top_${sx > 0 ? 'l' : 'r'}`, [rx, landingY, pedFrontZ + 0.46 * S], [rx, landingY + 0.72 * S, pedFrontZ + 0.46 * S], 0.024 * S, matSafety, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`stair_post_bot_${sx > 0 ? 'l' : 'r'}`, [rx, L.plinthH, pedFrontZ + 1.12 * S], [rx, L.plinthH + 0.68 * S, pedFrontZ + 1.12 * S], 0.024 * S, matSafety, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`stair_handrail_${sx > 0 ? 'l' : 'r'}`, [rx, landingY + 0.70 * S, pedFrontZ + 0.46 * S], [rx, L.plinthH + 0.66 * S, pedFrontZ + 1.12 * S], 0.026 * S, matSafety, { parent: animGroup, embed: 0.025 * S });
    }

    // 4. Rear Service Hatch & Cable Conduit (Back-3/4 Polish)
    const pedRearZ = -0.25 * S - L.baseD * 0.5;
    const rearHatch = makeMesh('booth_rear_hatch', makeRecessedPanel(0.84 * S, 0.72 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.018 * S, { upAxis: '-z' }), matSteel);
    rearHatch.position.set(0.32 * S, pedBaseY + 0.58 * S, pedRearZ - 0.06 * S);
    animGroup.add(rearHatch);

    makeStrutBetween('booth_rear_conduit', [-0.45 * S, L.plinthH, pedRearZ - 0.06 * S], [-0.45 * S, dripY + L.waistH + L.winH, pedRearZ - 0.06 * S], 0.038 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S });

    // 5. Canted Watch Cabin Waist, Panoramic Windows & Mullions
    const cabinZ = -0.25 * S;
    const waistY = dripY + 0.04 * S;
    const cabinWaist = markNamedPart(makeMesh('booth_cabin_waist', makeRoundedBox(L.cabinW, L.waistH, L.cabinD, 0.05 * S, 2, 2.45, 1.04), matUpper));
    cabinWaist.position.set(0, waistY + L.waistH * 0.5, cabinZ);
    animGroup.add(cabinWaist);

    const winBotY = waistY + L.waistH - 0.02 * S;
    const winTopY = winBotY + L.winH;
    const botHalfW = L.cabinW * 0.51;
    const botHalfD = L.cabinD * 0.51;
    const topHalfW = botHalfW + L.cantOut;
    const topHalfD = botHalfD + L.cantOut;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `cabin_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * botHalfW, winBotY, cabinZ + sz * botHalfD],
                [sx * topHalfW, winTopY + 0.04 * S, cabinZ + sz * topHalfD],
                0.058 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `cabin_mid_mullion_${sz > 0 ? 'f' : 'b'}`,
            [0, winBotY, cabinZ + sz * botHalfD],
            [0, winTopY + 0.04 * S, cabinZ + sz * topHalfD],
            0.036 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const cantAngle = Math.atan2(L.cantOut, L.winH);
    const slantH = Math.hypot(L.winH, L.cantOut) + 0.04 * S;
    const midHalfW = (botHalfW + topHalfW) * 0.5 - 0.04 * S;
    const midHalfD = (botHalfD + topHalfD) * 0.5 - 0.04 * S;
    const winMidY = (winBotY + winTopY) * 0.5;

    const glassFBGeo = makeRoundedBox(midHalfW * 1.94, slantH, 0.032 * S, 0.008 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
        const gf = makeMesh(`booth_glass_${sz > 0 ? 'front' : 'back'}`, glassFBGeo, matGlass, false);
        gf.position.set(0, winMidY, cabinZ + sz * midHalfD);
        gf.rotation.x = sz * cantAngle;
        animGroup.add(gf);
    }
    glassFBGeo.dispose();

    const glassLRGeo = makeRoundedBox(0.032 * S, slantH, midHalfD * 1.94, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const gs = makeMesh(`booth_glass_${sx > 0 ? 'left' : 'right'}`, glassLRGeo, matGlass, false);
        gs.position.set(sx * midHalfW, winMidY, cabinZ);
        gs.rotation.z = -sx * cantAngle;
        animGroup.add(gs);
    }
    glassLRGeo.dispose();

    // 6. Interior Control Console, Glowing Radar Display & Stool
    const floorY = winBotY - 0.24 * S;
    const consoleDesk = markNamedPart(makeMesh('booth_console_desk', makeRoundedBox(L.cabinW * 0.72, 0.52 * S, 0.56 * S, 0.04 * S, 2, 2.5), matDarkIron));
    consoleDesk.position.set(0, floorY + 0.26 * S, cabinZ + L.cabinD * 0.22);
    animGroup.add(consoleDesk);

    const consoleSlope = makeMesh('booth_console_slope', makeRoundedBox(L.cabinW * 0.66, 0.26 * S, 0.36 * S, 0.03 * S, 2, 2.5), matSteel);
    consoleSlope.position.set(0, floorY + 0.58 * S, cabinZ + L.cabinD * 0.24);
    consoleSlope.rotation.x = -0.35;
    animGroup.add(consoleSlope);

    const radarScreenMat = makeCanvasDecal('mat_hcb_radar_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A1C26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = radarHex;
        ctx2d.lineWidth = 4;
        const cx = w * 0.34, cy = h * 0.52, rMax = h * 0.36;
        for (const f of [0.35, 0.68, 1.0]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rMax * f, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rMax * 0.78, cy - rMax * 0.55);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(w * 0.66, h * 0.20, w * 0.26, h * 0.14);
        ctx2d.fillStyle = radarHex;
        ctx2d.fillRect(w * 0.66, h * 0.44, w * 0.20, h * 0.10);
        ctx2d.fillRect(w * 0.66, h * 0.64, w * 0.24, h * 0.10);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: radarHex, dayEmissiveIntensity: 0.35, nightEmissive: radarHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('booth_console_screen', consoleSlope, radarScreenMat, [L.cabinW * 0.44, 0.22 * S], { face: '+y', surfaceOffset: 0.012 * S, parent: consoleSlope });

    for (const sx of [-1, 1]) {
        const lever = makeMesh(`booth_throttle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.5), matSafety);
        lever.position.set(sx * 0.58 * S, floorY + 0.68 * S, cabinZ + L.cabinD * 0.22);
        lever.rotation.x = 0.25;
        animGroup.add(lever);
    }

    const stoolBase = makeMesh('booth_stool_base', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.06 * S, 0.06 * S], [0.05 * S, 0.44 * S], [0, 0.44 * S]], 12), matDarkIron);
    stoolBase.position.set(0.15 * S, floorY, cabinZ - 0.32 * S);
    const stoolSeat = makeMesh('booth_stool_seat', makeRoundedBox(0.42 * S, 0.10 * S, 0.42 * S, 0.04 * S, 2, 2.3), matSafety);
    stoolSeat.position.set(0.15 * S, floorY + 0.46 * S, cabinZ - 0.32 * S);
    const ceilingLamp = makeMesh('booth_ceiling_lamp', makeRoundedBox(0.68 * S, 0.08 * S, 0.36 * S, 0.02 * S, 1, 2.5), matCabinGlow, false);
    ceilingLamp.position.set(0, winTopY - 0.04 * S, cabinZ);
    animGroup.add(stoolBase, stoolSeat, ceilingLamp);

    // 7. Cantilevered Overhanging Roof, Fascia Signage & Floodlight
    const roofBaseY = winTopY;
    const roofDeck = markNamedPart(makeMesh('booth_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.06 * S, 2, 2.45)), matHull));
    roofDeck.position.set(0, roofBaseY + L.roofH * 0.5, cabinZ + 0.08 * S);
    animGroup.add(roofDeck);

    const roofTopY = roofBaseY + L.roofH;
    const roofCap = makeMesh('booth_roof_cap', makeRoundedBox(L.roofW - 0.34 * S, 0.12 * S, L.roofD - 0.34 * S, 0.04 * S, 2, 2.5), matUpper);
    roofCap.position.set(0, roofTopY + 0.05 * S, cabinZ + 0.08 * S);
    animGroup.add(roofCap);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `roof_bracket_${sx > 0 ? 'l' : 'r'}`,
            [sx * (topHalfW - 0.06 * S), winTopY - 0.26 * S, cabinZ + topHalfD - 0.02 * S],
            [sx * (topHalfW - 0.06 * S), roofBaseY + 0.02 * S, cabinZ + 0.08 * S + L.roofD * 0.46],
            0.036 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const signBoard = markNamedPart(makeMesh('booth_sign_board', makeRoundedBox(1.56 * S, 0.34 * S, 0.10 * S, 0.02 * S, 2, 2.5), matDarkIron));
    signBoard.position.set(0.18 * S, roofBaseY + L.roofH * 0.56, cabinZ + 0.08 * S + L.roofD * 0.5 + 0.04 * S);
    animGroup.add(signBoard);

    const signMat = makeCanvasDecal('mat_hcb_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#182433';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.save();
        ctx2d.translate(18, 18);
        drawCivilizationMotif(ctx2d, h - 36, h - 36, 'maritime_compass', { bgColor: '#182433', primaryColor: '#E6B84C', accentColor: pal.safety, transparentBg: true });
        ctx2d.restore();
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PORT CTRL 04', h + 14, h * 0.52, w - h - 34);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.10,
        dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.12, nightEmissive: '#FFE8B0', nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('booth_sign_plaque', signBoard, signMat, [1.44 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.015 * S, parent: animGroup });

    const floodHood = makeMesh('booth_floodlight_hood', makeRoundedBox(0.32 * S, 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.5), matDarkIron);
    floodHood.position.set(L.entryX, roofBaseY - 0.06 * S, cabinZ + 0.08 * S + L.roofD * 0.44);
    floodHood.rotation.x = 0.45;
    const floodLens = makeMesh('booth_floodlight_lens', makeRoundedBox(0.24 * S, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBeacon, false);
    floodLens.position.set(L.entryX, roofBaseY - 0.11 * S, cabinZ + 0.08 * S + L.roofD * 0.48);
    floodLens.rotation.x = 0.45;
    animGroup.add(floodHood, floodLens);

    // 8. Optional Rotating Marine Radar & Asymmetric Signal Mast (360-deg Sweep Safe)
    const capTopY = roofTopY + 0.10 * S;
    if (hasRadarAndMast) {
        const radarPed = markNamedPart(makeMesh('booth_radar_pedestal', makeRoundedBox(0.46 * S, 0.54 * S, 0.46 * S, 0.06 * S, 2, 2.45, 0.72), matUpper));
        radarPed.position.set(L.radarX, capTopY + 0.25 * S, cabinZ + L.radarZ);
        animGroup.add(radarPed);

        const radarCollar = makeMesh('booth_radar_collar', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.12 * S], [0, 0.12 * S]], 14), matDarkIron);
        radarCollar.position.set(L.radarX, capTopY + 0.50 * S, cabinZ + L.radarZ);
        animGroup.add(radarCollar);

        const radarPivotY = capTopY + 0.64 * S;
        const radarPivot = mountPivotAtLocal('radar_rotor_pivot', animGroup, [L.radarX, radarPivotY, cabinZ + L.radarZ], {
            role: 'radar_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y' }
        });

        const radarBarGroup = new THREE.Group();
        const radarHub = makeMesh('radar_scanner_hub', makeRoundedBox(0.22 * S, 0.14 * S, 0.20 * S, 0.04 * S, 2, 2.5), matDarkIron);
        const radarBar = markNamedPart(makeMesh('radar_scanner_bar', makeRoundedBox(1.18 * S, 0.11 * S, 0.16 * S, 0.04 * S, 2, 2.4), matRadarBar));
        radarBar.position.set(0, 0.05 * S, 0);
        const capGeo = makeRoundedBox(0.08 * S, 0.13 * S, 0.18 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const rc = makeMesh(`radar_tip_${sx > 0 ? 'l' : 'r'}`, capGeo, matSafety);
            rc.position.set(sx * 0.58 * S, 0.05 * S, 0);
            radarBarGroup.add(rc);
        }
        capGeo.dispose();
        radarBarGroup.add(radarHub, radarBar);
        attachCenteredSpinMesh(radarPivot, radarBarGroup, 'y');

        const mastFlange = makeMesh('booth_mast_flange', makeLatheProfile([[0, 0], [0.18 * S, 0], [0.14 * S, 0.08 * S], [0, 0.08 * S]], 12), matDarkIron);
        mastFlange.position.set(L.mastX, capTopY - 0.01 * S, cabinZ + L.mastZ);
        animGroup.add(mastFlange);

        const mastTopY = capTopY + 1.48 * S;
        makeStrutBetween('booth_signal_mast', [L.mastX, capTopY, cabinZ + L.mastZ], [L.mastX, mastTopY, cabinZ + L.mastZ], [L.rMast * 1.25, L.rMast * 0.75], matSteel, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('booth_mast_yardarm_hi', [L.mastX - 0.36 * S, mastTopY - 0.32 * S, cabinZ + L.mastZ], [L.mastX + 0.36 * S, mastTopY - 0.32 * S, cabinZ + L.mastZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('booth_mast_yardarm_lo', [L.mastX - 0.24 * S, mastTopY - 0.62 * S, cabinZ + L.mastZ], [L.mastX + 0.24 * S, mastTopY - 0.62 * S, cabinZ + L.mastZ], 0.020 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

        const beaconBase = makeMesh('booth_beacon_base', makeLatheProfile([[0, 0], [0.12 * S, 0], [0.10 * S, 0.10 * S], [0, 0.10 * S]], 12), matDarkIron);
        beaconBase.position.set(L.mastX, mastTopY - 0.02 * S, cabinZ + L.mastZ);
        const beaconDome = markNamedPart(makeMesh('booth_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 10), matBeacon, false));
        beaconDome.position.set(L.mastX, mastTopY + 0.12 * S, cabinZ + L.mastZ);
        animGroup.add(beaconBase, beaconDome);
    }

    // 9. Optional Dockside Accessories (Lifebuoy, PA Horns, Bollards, Rooftop HVAC)
    if (hasDockAccessories) {
        const bollardGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.16 * S, 0.06 * S], [0.11 * S, 0.08 * S], [0.11 * S, 0.32 * S], [0.16 * S, 0.36 * S], [0.15 * S, 0.42 * S], [0, 0.42 * S]], 14);
        for (const [bi, xr] of [[-1, -0.82], [1, 0.82]]) {
            const bol = makeMesh(`dock_bollard_${bi > 0 ? 'l' : 'r'}`, bollardGeo, matSafety);
            placeOnPlinth(bol, plinth, { xRatio: xr, zRatio: 0.78, margin: 0.24 * S, embed: 0.03 * S });
            animGroup.add(bol);
        }
        bollardGeo.dispose();

        const buoyX = L.cabinW * 0.5 + 0.09 * S;
        const buoyY = waistY + L.waistH * 0.45;
        const buoyBracket = makeMesh('lifebuoy_bracket', makeRoundedBox(0.14 * S, 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.5), matDarkIron);
        buoyBracket.position.set(buoyX - 0.05 * S, buoyY, cabinZ + 0.20 * S);
        const buoyRing = markNamedPart(makeMesh('booth_lifebuoy', new THREE.TorusGeometry(L.rBuoy, L.rBuoyTube, 10, 20), matSafety));
        buoyRing.position.set(buoyX, buoyY, cabinZ + 0.20 * S);
        buoyRing.rotation.y = Math.PI * 0.5;
        animGroup.add(buoyBracket, buoyRing);

        const strapGeo = makeRoundedBox(0.17 * S, 0.09 * S, 0.16 * S, 0.02 * S, 1, 2.5);
        for (let si = 0; si < 4; si++) {
            const ang = si * Math.PI * 0.5;
            const st = makeMesh(`lifebuoy_strap_${si + 1}`, strapGeo, matUpper);
            st.position.set(buoyX, buoyY + Math.sin(ang) * L.rBuoy, cabinZ + 0.20 * S + Math.cos(ang) * L.rBuoy);
            st.rotation.x = -ang;
            animGroup.add(st);
        }
        strapGeo.dispose();

        const hornGeo = makeLatheProfile([[0, 0], [0.05 * S, 0], [0.07 * S, 0.12 * S], [0.15 * S, 0.28 * S], [0.14 * S, 0.30 * S], [0, 0.24 * S]], 12);
        hornGeo.rotateX(Math.PI * 0.5);
        const hornBarX = L.roofW * 0.34;
        const hornY = roofBaseY - 0.06 * S;
        const hornZ = cabinZ + 0.08 * S + L.roofD * 0.42;
        const hornMount = makeMesh('pa_horn_mount', makeRoundedBox(0.42 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.5), matDarkIron);
        hornMount.position.set(hornBarX, hornY + 0.05 * S, hornZ - 0.04 * S);
        animGroup.add(hornMount);
        for (const sx of [-1, 1]) {
            const horn = makeMesh(`pa_hailer_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matUpper);
            horn.position.set(hornBarX + sx * 0.16 * S, hornY - 0.04 * S, hornZ);
            horn.rotation.set(0.24, sx * 0.28, 0);
            animGroup.add(horn);
        }
        hornGeo.dispose();

        const hvac = markNamedPart(makeMesh('booth_hvac_unit', makeRoundedBox(0.76 * S, 0.38 * S, 0.52 * S, 0.05 * S, 2, 2.5), matSteel));
        hvac.position.set(0.46 * S, capTopY + 0.18 * S, cabinZ - 0.68 * S);
        const hvacGrille = makeMesh('booth_hvac_grille', makeRecessedPanel(0.42 * S, 0.26 * S, 0.08 * S, 0.04 * S, 0.04 * S, 0.01 * S, { upAxis: '-z' }), matDarkIron);
        hvacGrille.position.set(0.46 * S, capTopY + 0.18 * S, cabinZ - 0.96 * S);
        const ventPipe = makeMesh('booth_exhaust_vent', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.32 * S], [0.14 * S, 0.36 * S], [0.14 * S, 0.42 * S], [0, 0.42 * S]], 12), matDarkIron);
        ventPipe.position.set(-0.88 * S, capTopY - 0.02 * S, cabinZ - 0.64 * S);
        animGroup.add(hvac, hvacGrille, ventPipe);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.entryX, L.plinthH, pedFrontZ + 1.32 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', animGroup, [0, capTopY + (hasRadarAndMast ? 0.85 : 0.05) * S, cabinZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-(L.cabinW * 0.5 + 0.06 * S), waistY + L.waistH * 0.45, cabinZ], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, pedestal, landing], { name: 'col_booth_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cabinWaist, roofDeck, roofCap], { name: 'col_booth_cabin', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}