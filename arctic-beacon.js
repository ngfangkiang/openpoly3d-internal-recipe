// Asset: arctic_beacon | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi arctic expedition rescue beacon tower on faceted glacial plinth with rotating Fresnel core & wind anemometer.
// Hardware: rotary_mechanism (rotor_pivot -> core_pivot, anemometer_pivot), 4 sockets, 2-3 analytical colliders, day/night emissive.

export const meta = {
    id: 'arctic_beacon',
    name: 'Arctic Beacon',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_beacon', 'night_lights', 'equippable_sockets'],
    sceneTags: ['beacon', 'arctic', 'tundra', 'polar', 'lighthouse', 'outpost', 'tower', 'snow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'expedition_orange', options: ['expedition_orange', 'glacier_cobalt', 'polar_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.4, step: 0.4 },
        hasSolarAndComms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Expedition Orange Beacon', values: { colorway: 'expedition_orange', accentColor: '', towerHeight: 3.6, hasSolarAndComms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Relay', values: { colorway: 'glacier_cobalt', accentColor: '', towerHeight: 2.8, hasSolarAndComms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Polar Lighthouse', values: { colorway: 'polar_crimson', accentColor: '', towerHeight: 4.4, hasSolarAndComms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Polar Night Strobe', values: { colorway: 'glacier_cobalt', accentColor: '#00E5FF', towerHeight: 4.0, hasSolarAndComms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Ridge Marker', values: { colorway: 'polar_crimson', accentColor: '#FF9E2C', towerHeight: 3.2, hasSolarAndComms: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_research_hut', 'polar_snowcat_rover', 'ice_core_drill_rig', 'tundra_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['expedition_orange', 'glacier_cobalt', 'polar_crimson'], 'expedition_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.8, 4.4, 3.6);
    const hasSolarAndComms = options.hasSolarAndComms !== undefined ? Boolean(options.hasSolarAndComms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSolarAndComms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        expedition_orange: { hull: '#E2632A', trim: '#E5EEF6', steel: '#36404C', rock: '#688096', snow: '#EEF5FB', brass: '#D4A24C', glow: '#FF9E2C' },
        glacier_cobalt: { hull: '#2F6FD6', trim: '#EAF2FA', steel: '#2E3947', rock: '#5C7791', snow: '#EEF5FB', brass: '#D4A24C', glow: '#00E5FF' },
        polar_crimson: { hull: '#C93B4B', trim: '#F2ECE4', steel: '#383D46', rock: '#6B7A8C', snow: '#EEF5FB', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.expedition_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.34 * S;
    const foundationH = 0.24 * S;
    const shaftBaseY = plinthH + foundationH - 0.04 * S;
    const shaftH = towerHeight * S;
    const galleryDeckY = shaftBaseY + shaftH;
    const deckThick = 0.16 * S;
    const lanternBaseY = galleryDeckY + deckThick - 0.02 * S;
    const lanternPedH = 0.24 * S;
    const lanternGlassH = 0.84 * S;
    const rotorY = lanternBaseY + lanternPedH + lanternGlassH * 0.5;
    const capBaseY = lanternBaseY + lanternPedH + lanternGlassH - 0.02 * S;
    const capH = 0.44 * S;
    const anemometerY = capBaseY + capH + 0.18 * S;

    const L = strictLayout({
        S,
        rPlinth: 1.92 * S,
        plinthH,
        rFoundation: 1.06 * S,
        foundationH,
        shaftBaseY,
        shaftW: 1.38 * S,
        shaftD: 1.38 * S,
        shaftH,
        shaftTaper: 0.76,
        galleryDeckY,
        rDeck: 1.12 * S,
        deckThick,
        railH: 0.44 * S,
        lanternBaseY,
        lanternPedH,
        rPedestal: 0.66 * S,
        lanternGlassH,
        rGlass: 0.56 * S,
        rotorY,
        rCore: 0.19 * S,
        rLens: 0.22 * S,
        lensZ: 0.32 * S,
        capBaseY,
        rCap: 0.76 * S,
        capH,
        anemometerY,
        rCupArm: 0.30 * S,
        rCup: 0.075 * S,
        rPorthole: 0.21 * S,
        rDish: 0.34 * S,
        hasSolarAndComms: hasSolarAndComms ? 1 : 0
    });

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.4);

    const matHull = makeMat('mat_beacon_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', aoMode: 'cool'
    });
    const matTrim = makeMat('mat_beacon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.06, aoMode: 'cool'
    });
    const matSnow = makeMat('mat_beacon_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.90, metalness: 0.02, aoMode: 'cool'
    });
    const matRock = makeMat('mat_beacon_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04, microKind: 'stone', aoMode: 'cool'
    });
    const matSteel = makeMat('mat_beacon_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_beacon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_beacon_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.74, metalness: 0.04, microKind: 'rubber'
    });
    const matSolar = makeMat('mat_beacon_solar', 'secondary_trim', {
        color: '#1E3A63', roughness: 0.20, metalness: 0.38, hdrMetalness: 0.64
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#A8E2FA', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matLed = makeMat('mat_beacon_led', 'emissive_core', {
        color: '#00E5FF', roughness: 0.16, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.24,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.expedition_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beacon_hull) matByName.mat_beacon_hull.color.set(p.hull);
        if (matByName.mat_beacon_trim) matByName.mat_beacon_trim.color.set(p.trim);
        if (matByName.mat_beacon_steel) matByName.mat_beacon_steel.color.set(p.steel);
        if (matByName.mat_beacon_rock) matByName.mat_beacon_rock.color.set(p.rock);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(g);
            setDayEmissive(matByName.mat_beacon_core, g, 0.30);
            setNightEmissive(matByName.mat_beacon_core, g, 1.65);
        }
        if (matByName.mat_beacon_led) {
            const ledC = rHex(applied.accentColor, '#00E5FF');
            matByName.mat_beacon_led.color.set(ledC);
            setDayEmissive(matByName.mat_beacon_led, ledC, 0.24);
            setNightEmissive(matByName.mat_beacon_led, ledC, 1.45);
        }
    });

    // 1. Glacial Rock & Snow Diorama Plinth
    const plinthGroup = makeGroup('beacon_plinth_group');
    animGroup.add(plinthGroup);

    const plinthRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.65],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ], 10)));
    const plinthRock = markNamedPart(makeMesh('plinth_rock_base', plinthRockGeo, matRock));
    plinthGroup.add(plinthRock);

    const snowCapGeo = makeLatheProfile([
        [0, L.plinthH - 0.04 * S],
        [L.rPlinth * 0.85, L.plinthH - 0.04 * S],
        [L.rPlinth * 0.86, L.plinthH + 0.05 * S],
        [L.rPlinth * 0.74, L.plinthH + 0.11 * S],
        [0, L.plinthH + 0.12 * S]
    ], 14);
    const snowCap = markNamedPart(makeMesh('plinth_snow_cap', snowCapGeo, matSnow));
    plinthGroup.add(snowCap);

    const driftGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.56, scaleZ: 1.15, seed: 17 });
    for (const [di, dx, dz, ry] of [
        [1, 0.98 * S, 0.86 * S, 0.4],
        [2, -1.04 * S, 0.72 * S, -0.7],
        [3, 0.88 * S, -0.96 * S, 1.2]
    ]) {
        const drift = makeMesh(`snow_drift_${di}`, driftGeo, matSnow);
        drift.position.set(dx, L.plinthH + 0.04 * S, dz);
        drift.rotation.y = ry;
        plinthGroup.add(drift);
    }
    driftGeo.dispose();

    const foundationGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH],
        [L.rFoundation, L.plinthH],
        [L.rFoundation * 0.98, L.plinthH + L.foundationH * 0.55],
        [L.rFoundation * 0.88, L.plinthH + L.foundationH],
        [0, L.plinthH + L.foundationH]
    ], 8));
    const foundationMesh = markNamedPart(makeMesh('foundation_collar', foundationGeo, matSteel));
    plinthGroup.add(foundationMesh);

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.04 * S, 2, 2.45));
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.04 * S], [0.024 * S, 0.055 * S], [0, 0.055 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const padR = L.rPlinth * 0.66;
        const px = Math.cos(ang) * padR;
        const pz = Math.sin(ang) * padR;
        const pad = makeMesh(`anchor_pad_${i + 1}`, padGeo, matSteel);
        pad.position.set(px, L.plinthH + 0.09 * S, pz);
        pad.rotation.y = -ang;
        plinthGroup.add(pad);

        const bolt = makeMesh(`anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(px, L.plinthH + 0.15 * S, pz);
        plinthGroup.add(bolt);

        const shaftR = L.shaftW * 0.45;
        makeStrutBetween(
            `anchor_strut_${i + 1}`,
            [Math.cos(ang) * shaftR, L.shaftBaseY + 0.62 * S, Math.sin(ang) * shaftR],
            [px, L.plinthH + 0.11 * S, pz],
            [0.068 * S, 0.082 * S],
            matSteel,
            { parent: plinthGroup, embed: 0.04 * S }
        );
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Primary Tapered Insulated Tower Shaft
    const towerGroup = makeGroup('beacon_tower_group');
    animGroup.add(towerGroup);

    const shaftMesh = markNamedPart(makeMesh(
        'beacon_shaft',
        makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.16 * S, 2, smooth, L.shaftTaper),
        matHull
    ));
    shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    towerGroup.add(shaftMesh);

    const evalShaftHalfSpan = (y) => {
        const t = clamp((y - L.shaftBaseY) / L.shaftH, 0, 1, 0);
        return (L.shaftW * 0.5) * (1 - (1 - L.shaftTaper) * t);
    };

    // Horizontal Frost-White Thermal Bands & Rivets
    for (const [ci, frac] of [[1, 0.34], [2, 0.72]]) {
        const cy = L.shaftBaseY + L.shaftH * frac;
        const span = evalShaftHalfSpan(cy) * 2 + 0.08 * S;
        const collar = makeMesh(
            `shaft_collar_${ci}`,
            bakeConvexEdgeHighlight(makeRoundedBox(span, 0.16 * S, span, 0.04 * S, 2, 2.45)),
            matTrim
        );
        collar.position.set(0, cy, 0);
        towerGroup.add(collar);
    }

    // Front (+Z) Recessed Service Hatch (Computed Strictly Proud of Tapered Wall)
    const hatchH = 0.94 * S;
    const hatchW = 0.74 * S;
    const hatchD = 0.22 * S;
    const hatchRecess = 0.11 * S;
    const hatchCenterY = L.shaftBaseY + 0.62 * S;
    const zWallAtHatchBot = evalShaftHalfSpan(hatchCenterY - hatchH * 0.5);
    const hatchCenterZ = zWallAtHatchBot + hatchD * 0.5 - (hatchD - hatchRecess) + 0.015 * S;

    const serviceHatch = markNamedPart(makeMesh(
        'service_hatch',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, hatchRecess, 0.02 * S, { face: '+z' }),
        matTrim
    ));
    serviceHatch.position.set(0, hatchCenterY, hatchCenterZ);
    towerGroup.add(serviceHatch);

    const hatchHandle = makeMesh('hatch_latch_handle', makeRoundedBox(0.16 * S, 0.05 * S, 0.08 * S, 0.014 * S, 1, 2.5), matBrass);
    hatchHandle.position.set(0.18 * S, hatchCenterY, hatchCenterZ + hatchD * 0.5 + 0.01 * S);
    towerGroup.add(hatchHandle);

    const hatchLed = makeMesh('hatch_status_led', makeRoundedBox(0.14 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.5), matLed, false);
    hatchLed.position.set(-0.18 * S, hatchCenterY + 0.34 * S, hatchCenterZ + hatchD * 0.5 + 0.012 * S);
    towerGroup.add(hatchLed);

    const hatchDecalMat = makeCanvasDecal('mat_beacon_hatch_decal', (ctx, w, h) => {
        ctx.fillStyle = '#243140';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2632A';
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#E2632A';
        ctx.fillRect(36, 42, w - 72, 76);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARC-07', w * 0.5, 80, w - 96);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, 76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.52 - 54);
        ctx.lineTo(w * 0.5, h * 0.52 + 54);
        ctx.moveTo(w * 0.5 - 54, h * 0.52);
        ctx.lineTo(w * 0.5 + 54, h * 0.52);
        ctx.stroke();
        ctx.fillStyle = '#DCE6F0';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('RESCUE BEACON', w * 0.5, h - 76, w - 84);
    }, { width: 512, height: 512, transparent: false, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('hatch_sign_decal', serviceHatch, hatchDecalMat, [hatchW * 0.72, hatchH * 0.72], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.006 * S, parent: towerGroup
    });

    // Side (-X) Circular Barometer / Temp Gauge Porthole
    const gaugeY = L.shaftBaseY + L.shaftH * 0.54;
    const xWallAtGauge = evalShaftHalfSpan(gaugeY);
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rPorthole, 0],
        [L.rPorthole, 0.09 * S],
        [L.rPorthole * 0.86, 0.11 * S],
        [0, 0.11 * S]
    ], 16);
    const gaugeBezel = markNamedPart(makeMesh('side_gauge_bezel', gaugeBezelGeo, matBrass));
    gaugeBezel.position.set(-(xWallAtGauge - 0.03 * S), gaugeY, 0);
    gaugeBezel.rotation.z = Math.PI * 0.5;
    towerGroup.add(gaugeBezel);

    const gaugeDialMat = makeCanvasDecal('mat_beacon_gauge_dial', (ctx, w, h) => {
        ctx.fillStyle = '#F5F8FC';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B3A4A';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let t = 0; t < 12; t++) {
            const a = (t / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * h * 0.34);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.42, h * 0.5 + Math.sin(a) * h * 0.42);
            ctx.stroke();
        }
        ctx.strokeStyle = '#E2632A';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.5 + w * 0.24, h * 0.5 - h * 0.22);
        ctx.stroke();
        ctx.fillStyle = '#1D2733';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('-28C', w * 0.5, h * 0.72, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });
    mountSurfaceDecal('side_gauge_dial', gaugeBezel, gaugeDialMat, [L.rPorthole * 1.62, L.rPorthole * 1.62], {
        face: '-x', shape: 'circle', surfaceOffset: 0.006 * S, parent: towerGroup
    });

    // Back (-Z) Maintenance Ladder & Lower Exhaust Louver (Back-3/4 Polish)
    const ladderBotY = L.shaftBaseY + 0.14 * S;
    const ladderTopY = L.galleryDeckY + 0.06 * S;
    const ladderZBot = -(evalShaftHalfSpan(ladderBotY) + 0.12 * S);
    const ladderZTop = -(evalShaftHalfSpan(ladderTopY) + 0.12 * S);
    for (const sx of [-1, 1]) {
        const lx = sx * 0.18 * S;
        makeStrutBetween(
            `rear_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [lx, ladderBotY, ladderZBot],
            [lx, ladderTopY, ladderZTop],
            0.024 * S,
            matSteel,
            { parent: towerGroup, embed: 0.02 * S }
        );
        for (const f of [0.15, 0.55, 0.90]) {
            const by = ladderBotY + (ladderTopY - ladderBotY) * f;
            const bz = ladderZBot + (ladderZTop - ladderZBot) * f;
            makeStrutBetween(
                `rear_ladder_tie_${sx > 0 ? 'l' : 'r'}_${Math.round(f * 10)}`,
                [lx, by, bz],
                [lx, by, -(evalShaftHalfSpan(by) - 0.04 * S)],
                0.018 * S,
                matSteel,
                { parent: towerGroup, embed: 0.015 * S }
            );
        }
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const t = (r + 0.5) / rungCount;
        const ry = ladderBotY + (ladderTopY - ladderBotY) * t;
        const rz = ladderZBot + (ladderZTop - ladderZBot) * t;
        makeStrutBetween(`rear_ladder_rung_${r + 1}`, [-0.18 * S, ry, rz], [0.18 * S, ry, rz], 0.016 * S, matBrass, {
            parent: towerGroup, embed: 0.015 * S
        });
    }

    const rearVentY = L.shaftBaseY + 0.42 * S;
    const rearVentZ = -(evalShaftHalfSpan(rearVentY - 0.22 * S) + 0.05 * S);
    const rearVent = makeMesh('rear_thermal_vent', makeRecessedPanel(0.56 * S, 0.42 * S, 0.16 * S, 0.06 * S, 0.08 * S, 0.015 * S, { face: '-z' }), matSteel);
    rearVent.position.set(0.32 * S, rearVentY, rearVentZ);
    towerGroup.add(rearVent);

    // 3. Observation Gallery Deck & Handrails
    const galleryGroup = makeGroup('beacon_gallery_group');
    animGroup.add(galleryGroup);

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.galleryDeckY],
        [L.rDeck * 0.94, L.galleryDeckY],
        [L.rDeck, L.galleryDeckY + L.deckThick * 0.45],
        [L.rDeck, L.galleryDeckY + L.deckThick],
        [0, L.galleryDeckY + L.deckThick]
    ], 16));
    const galleryDeck = markNamedPart(makeMesh('gallery_deck', deckGeo, matSteel));
    galleryGroup.add(galleryDeck);

    const deckTrimRing = makeMesh('gallery_trim_ring', makeTaperedTube(
        Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return [Math.cos(a) * (L.rDeck + 0.01 * S), L.galleryDeckY + L.deckThick * 0.55, Math.sin(a) * (L.rDeck + 0.01 * S)];
        }),
        0.036 * S,
        { closed: true, tubularSeg: 24, radialSeg: 8 }
    ), matHull);
    galleryGroup.add(deckTrimRing);

    for (let i = 0; i < 4; i++) {
        const a = Math.PI * 0.25 + i * Math.PI * 0.5;
        const innerR = evalShaftHalfSpan(L.galleryDeckY - 0.48 * S) * 0.92;
        makeStrutBetween(
            `deck_bracket_${i + 1}`,
            [Math.cos(a) * innerR, L.galleryDeckY - 0.48 * S, Math.sin(a) * innerR],
            [Math.cos(a) * (L.rDeck * 0.88), L.galleryDeckY + 0.03 * S, Math.sin(a) * (L.rDeck * 0.88)],
            0.044 * S,
            matSteel,
            { parent: galleryGroup, embed: 0.03 * S }
        );
    }

    const railR = L.rDeck * 0.91;
    const railTopY = L.galleryDeckY + L.deckThick + L.railH;
    const railMidY = L.galleryDeckY + L.deckThick + L.railH * 0.52;
    const railPtsTop = [];
    const railPtsMid = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rx = Math.cos(a) * railR;
        const rz = Math.sin(a) * railR;
        railPtsTop.push([rx, railTopY, rz]);
        railPtsMid.push([rx, railMidY, rz]);
        makeStrutBetween(
            `rail_post_${i + 1}`,
            [rx, L.galleryDeckY + L.deckThick - 0.02 * S, rz],
            [rx, railTopY + 0.02 * S, rz],
            0.024 * S,
            matSteel,
            { parent: galleryGroup, embed: 0.02 * S }
        );
    }
    const topRail = markNamedPart(makeMesh('gallery_handrail_top', makeTaperedTube(railPtsTop, 0.028 * S, { closed: true, tubularSeg: 24, radialSeg: 8 }), matTrim));
    const midRail = makeMesh('gallery_handrail_mid', makeTaperedTube(railPtsMid, 0.018 * S, { closed: true, tubularSeg: 24, radialSeg: 6 }), matSteel);
    galleryGroup.add(topRail, midRail);

    // 4. Static Lantern Housing, Glass Drum & Weather Cap
    const lanternGroup = makeGroup('beacon_lantern_group');
    animGroup.add(lanternGroup);

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lanternBaseY],
        [L.rPedestal, L.lanternBaseY],
        [L.rPedestal * 0.94, L.lanternBaseY + L.lanternPedH],
        [0, L.lanternBaseY + L.lanternPedH]
    ], 16));
    const lanternPedestal = markNamedPart(makeMesh('lantern_pedestal', pedGeo, matHull));
    lanternGroup.add(lanternPedestal);

    const glassGeo = makeLatheProfile([
        [0, L.lanternBaseY + L.lanternPedH - 0.01 * S],
        [L.rGlass, L.lanternBaseY + L.lanternPedH - 0.01 * S],
        [L.rGlass, L.capBaseY + 0.02 * S],
        [0, L.capBaseY + 0.02 * S]
    ], 20);
    const lanternGlass = markNamedPart(makeMesh('lantern_glass_drum', glassGeo, matGlass, false));
    lanternGroup.add(lanternGlass);

    for (let m = 0; m < 4; m++) {
        const a = Math.PI * 0.25 + m * Math.PI * 0.5;
        const mx = Math.cos(a) * (L.rGlass + 0.022 * S);
        const mz = Math.sin(a) * (L.rGlass + 0.022 * S);
        makeStrutBetween(
            `lantern_mullion_${m + 1}`,
            [mx, L.lanternBaseY + L.lanternPedH - 0.02 * S, mz],
            [mx, L.capBaseY + 0.04 * S, mz],
            0.026 * S,
            matSteel,
            { parent: lanternGroup, embed: 0.02 * S }
        );
    }

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.capBaseY],
        [L.rCap, L.capBaseY],
        [L.rCap * 0.96, L.capBaseY + L.capH * 0.25],
        [L.rCap * 0.52, L.capBaseY + L.capH * 0.74],
        [L.rCap * 0.22, L.capBaseY + L.capH],
        [0, L.capBaseY + L.capH]
    ], 16));
    const lanternCap = markNamedPart(makeMesh('lantern_weather_cap', capGeo, matHull));
    lanternGroup.add(lanternCap);

    const capSnowGeo = makeLatheProfile([
        [0, L.capBaseY + L.capH * 0.58],
        [L.rCap * 0.64, L.capBaseY + L.capH * 0.58],
        [L.rCap * 0.42, L.capBaseY + L.capH * 0.86],
        [L.rCap * 0.20, L.capBaseY + L.capH + 0.04 * S],
        [0, L.capBaseY + L.capH + 0.05 * S]
    ], 14);
    const capSnow = makeMesh('lantern_cap_snow', capSnowGeo, matSnow);
    lanternGroup.add(capSnow);

    // 5. Rotary Mechanism: Fresnel Beacon Carousel (rotor_pivot -> core_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'beacon_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.34 * S],
        [0.24 * S, -0.34 * S],
        [0.26 * S, -0.22 * S],
        [0.14 * S, -0.18 * S],
        [0, -0.18 * S]
    ], 12);
    const rotorHub = makeMesh('rotor_turntable_hub', rotorHubGeo, matBrass);
    rotorPivot.add(rotorHub);

    const rotorTopRingGeo = makeLatheProfile([
        [0, 0.22 * S],
        [0.22 * S, 0.22 * S],
        [0.22 * S, 0.30 * S],
        [0, 0.30 * S]
    ], 12);
    rotorPivot.add(makeMesh('rotor_top_cap', rotorTopRingGeo, matBrass));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const coreCrystalGeo = makeFaceted(makeLatheProfile([
        [0, -0.20 * S],
        [L.rCore * 0.72, -0.14 * S],
        [L.rCore, 0],
        [L.rCore * 0.72, 0.14 * S],
        [0, 0.20 * S]
    ], 8));
    const coreMesh = markNamedPart(makeMesh('beacon_fresnel_core', coreCrystalGeo, matCore, false));
    corePivot.add(coreMesh);

    const lensBezelGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rLens, -0.05 * S],
        [L.rLens, 0.05 * S],
        [L.rLens * 0.78, 0.07 * S],
        [0, 0.07 * S]
    ], 14);
    const lensGlowGeo = makeLatheProfile([
        [0, 0],
        [L.rLens * 0.74, 0],
        [L.rLens * 0.66, 0.06 * S],
        [0, 0.08 * S]
    ], 12);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const bezel = makeMesh(`fresnel_bezel_${tag}`, lensBezelGeo, matBrass);
        bezel.position.set(0, 0, sz * L.lensZ);
        bezel.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        rotorPivot.add(bezel);

        const lens = makeMesh(`fresnel_lens_${tag}`, lensGlowGeo, matCore, false);
        lens.position.set(0, 0, sz * (L.lensZ + 0.03 * S));
        lens.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        rotorPivot.add(lens);

        makeStrutBetween(`fresnel_arm_${tag}`, [0, -0.22 * S, 0], [0, -0.06 * S, sz * L.lensZ], 0.022 * S, matSteel, {
            parent: rotorPivot, embed: 0.02 * S
        });
    }
    lensBezelGeo.dispose();
    lensGlowGeo.dispose();

    // 6. Top Anemometer Wind-Spinner (anemometer_pivot)
    const mastPost = makeMesh('anemometer_mast', makeLatheProfile([
        [0, L.capBaseY + L.capH - 0.04 * S],
        [0.048 * S, L.capBaseY + L.capH - 0.04 * S],
        [0.034 * S, L.anemometerY + 0.16 * S],
        [0, L.anemometerY + 0.22 * S]
    ], 8), matSteel);
    lanternGroup.add(mastPost);

    const anemometerPivot = markNamedPart(mountPivotAtLocal('anemometer_pivot', animGroup, [0, L.anemometerY, 0], {
        role: 'wind_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y' }
    }));

    anemometerPivot.add(makeMesh('anemometer_hub', makeLatheProfile([
        [0, -0.05 * S], [0.065 * S, -0.05 * S], [0.065 * S, 0.05 * S], [0, 0.05 * S]
    ], 10), matBrass));

    const cupGeo = makeLatheProfile([
        [0, 0],
        [L.rCup, 0],
        [L.rCup * 0.94, L.rCup * 0.65],
        [L.rCup * 0.48, L.rCup * 1.05],
        [0, L.rCup * 1.15]
    ], 10);
    for (let c = 0; c < 3; c++) {
        const a = (c / 3) * Math.PI * 2;
        const cx = Math.cos(a) * L.rCupArm;
        const cz = Math.sin(a) * L.rCupArm;
        makeStrutBetween(`anemometer_arm_${c + 1}`, [0, 0, 0], [cx, 0, cz], 0.016 * S, matSteel, {
            parent: anemometerPivot, embed: 0.015 * S
        });
        const cup = makeMesh(`anemometer_cup_${c + 1}`, cupGeo, matHull);
        cup.position.set(cx, 0, cz);
        cup.rotation.set(0, -a, Math.PI * 0.5);
        anemometerPivot.add(cup);
    }
    cupGeo.dispose();

    // 7. Hero Asymmetric Solar Wing, Thermal Battery & Comms Dish (Structure Knob)
    let solarGroup = null;
    if (hasSolarAndComms) {
        solarGroup = makeGroup('beacon_aux_group');
        animGroup.add(solarGroup);

        // +X Side Angled Solar Panel Wing (Strictly Below Gallery Deck)
        const solarY = L.shaftBaseY + L.shaftH * 0.56;
        const solarWallX = evalShaftHalfSpan(solarY);
        const panelCenterX = solarWallX + 0.52 * S;
        const solarFrame = markNamedPart(makeMesh(
            'solar_wing_frame',
            makeRecessedPanel(0.76 * S, 0.96 * S, 0.10 * S, 0.06 * S, 0.04 * S, 0.014 * S, { face: '+z' }),
            matSteel
        ));
        solarFrame.position.set(panelCenterX, solarY, 0.04 * S);
        solarFrame.rotation.set(-0.34, 0.12, 0);
        solarGroup.add(solarFrame);

        const solarCells = makeMesh('solar_wing_cells', makeRoundedBox(0.62 * S, 0.82 * S, 0.04 * S, 0.01 * S, 1, 2.5), matSolar);
        solarCells.position.set(panelCenterX, solarY, 0.055 * S);
        solarCells.rotation.set(-0.34, 0.12, 0);
        solarGroup.add(solarCells);

        for (const dy of [-0.24 * S, 0.24 * S]) {
            makeStrutBetween(
                `solar_mount_arm_${dy > 0 ? 'top' : 'bot'}`,
                [solarWallX - 0.05 * S, solarY + dy, 0],
                [panelCenterX - 0.24 * S, solarY + dy * 0.85, 0.02 * S],
                0.032 * S,
                matSteel,
                { parent: solarGroup, embed: 0.03 * S }
            );
        }

        // -X Lower Thermal Battery Pack + Curved Power Conduit
        const batY = L.shaftBaseY + 0.56 * S;
        const batWallX = evalShaftHalfSpan(batY);
        const batX = -(batWallX + 0.28 * S);
        const batteryBox = markNamedPart(makeMesh(
            'thermal_battery_pack',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.64 * S, 0.58 * S, 0.06 * S, 2, 2.45)),
            matTrim
        ));
        batteryBox.position.set(batX, batY, 0.08 * S);
        solarGroup.add(batteryBox);

        const batBand = makeMesh('battery_strap_band', makeRoundedBox(0.49 * S, 0.10 * S, 0.61 * S, 0.02 * S, 1, 2.5), matRubber);
        batBand.position.set(batX, batY, 0.08 * S);
        solarGroup.add(batBand);

        const batLed = makeMesh('battery_charge_led', makeRoundedBox(0.05 * S, 0.14 * S, 0.06 * S, 0.01 * S, 1, 2.5), matLed, false);
        batLed.position.set(batX - 0.23 * S, batY + 0.16 * S, 0.22 * S);
        solarGroup.add(batLed);

        const conduitPts = [
            [batX + 0.04 * S, batY + 0.30 * S, 0.08 * S],
            [batX + 0.04 * S, batY + 0.52 * S, 0.08 * S],
            [-(batWallX - 0.05 * S), batY + 0.56 * S, 0.08 * S]
        ];
        const conduit = makeMesh('battery_power_conduit', makeTaperedTube(conduitPts, 0.036 * S, { tubularSeg: 14, radialSeg: 8 }), matRubber);
        solarGroup.add(conduit);

        // Asymmetric Plinth-Clamped Comms Mast & Dish (+X, -Z quadrant, top strictly below galleryDeckY)
        const dishMastX = 1.06 * S;
        const dishMastZ = -0.82 * S;
        const dishMastTopY = Math.min(L.galleryDeckY - 0.45 * S, L.shaftBaseY + L.shaftH * 0.72);
        makeStrutBetween(
            'comms_dish_mast',
            [dishMastX, L.plinthH + 0.04 * S, dishMastZ],
            [dishMastX, dishMastTopY, dishMastZ],
            0.042 * S,
            matSteel,
            { parent: solarGroup, embed: 0.04 * S }
        );
        makeStrutBetween(
            'comms_mast_brace',
            [evalShaftHalfSpan(L.shaftBaseY + 0.85 * S) - 0.04 * S, L.shaftBaseY + 0.85 * S, -0.36 * S],
            [dishMastX, L.shaftBaseY + 1.08 * S, dishMastZ],
            0.026 * S,
            matSteel,
            { parent: solarGroup, embed: 0.03 * S }
        );

        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDish * 0.35, 0.02 * S],
            [L.rDish * 0.78, 0.09 * S],
            [L.rDish, 0.16 * S],
            [L.rDish * 0.94, 0.18 * S],
            [L.rDish * 0.72, 0.11 * S],
            [0, 0.04 * S]
        ], 14);
        const dishMesh = markNamedPart(makeMesh('comms_parabolic_dish', dishGeo, matTrim));
        dishMesh.position.set(dishMastX, dishMastTopY - 0.06 * S, dishMastZ);
        dishMesh.rotation.set(0.72, 0.55 + (rand() - 0.5) * 0.06, 0);
        solarGroup.add(dishMesh);

        const feedHorn = makeMesh('comms_dish_feedhorn', makeLatheProfile([
            [0, 0], [0.025 * S, 0], [0.042 * S, 0.22 * S], [0, 0.25 * S]
        ], 8), matBrass);
        feedHorn.position.set(dishMastX, dishMastTopY - 0.06 * S, dishMastZ);
        feedHorn.rotation.copy(dishMesh.rotation);
        solarGroup.add(feedHorn);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.11 * S, L.rPlinth * 0.72], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.anemometerY + 0.22 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('beacon_beam_fx', rotorPivot, [0, 0, L.lensZ + 0.08 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_status']
    });
    addSocket('power_port', animGroup, [-(evalShaftHalfSpan(L.shaftBaseY + 0.56 * S) + 0.02 * S), L.shaftBaseY + 0.56 * S, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider(plinthGroup, { name: 'col_beacon_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([towerGroup, galleryGroup, lanternGroup], { name: 'col_beacon_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (solarGroup) {
        addAutoCollider(solarGroup, { name: 'col_beacon_aux', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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