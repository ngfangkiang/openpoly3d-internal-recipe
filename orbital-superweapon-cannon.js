// Asset: orbital_superweapon_cannon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'orbital_superweapon_cannon',
    name: 'Orbital Superweapon Cannon',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_elevation', 'pipe_ports', 'vfx_muzzle'],
    sceneTags: ['orbital', 'cannon', 'superweapon', 'space', 'scifi', 'turret', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_titanium', options: ['imperial_titanium', 'obsidian_siege', 'vanguard_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        ringCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasShieldFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Titanium Cannon',
            values: { colorway: 'imperial_titanium', accentColor: '', barrelLength: 1.0, ringCount: 3, hasShieldFins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Orbital Battery',
            values: { colorway: 'vanguard_white', accentColor: '', barrelLength: 0.8, ringCount: 2, hasShieldFins: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Dreadnought Array',
            values: { colorway: 'obsidian_siege', accentColor: '#FF3B6B', barrelLength: 1.25, ringCount: 4, hasShieldFins: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Overcharge Mode',
            values: { colorway: 'imperial_titanium', accentColor: '#00E5FF', barrelLength: 1.05, ringCount: 3, hasShieldFins: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vanguard Long-Rail Variant',
            values: { colorway: 'vanguard_white', accentColor: '#FF9E2C', barrelLength: 1.15, ringCount: 4, hasShieldFins: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_power_capacitor', 'deep_space_radar_dish', 'planetary_shield_generator', 'heavy_railgun_ammo_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_titanium', 'obsidian_siege', 'vanguard_white'], 'imperial_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.8, 1.25, 1.0);
    const ringCount = clampInt(options.ringCount, 2, 4, 3);
    const hasShieldFins = options.hasShieldFins !== undefined ? Boolean(options.hasShieldFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, ringCount, hasShieldFins, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_titanium: { armor: '#7A8696', frame: '#363D47', hardware: '#D4A24C', base: '#252932', glow: '#00E5FF', stripe: '#E2A03F' },
        obsidian_siege: { armor: '#3A404A', frame: '#22262E', hardware: '#B8C4D0', base: '#1C1F26', glow: '#FF3B6B', stripe: '#C93B4B' },
        vanguard_white: { armor: '#D8E0E8', frame: '#3C4654', hardware: '#D4A24C', base: '#282E38', glow: '#FF9E2C', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.08 * S,
        plinthH: 0.34 * S,
        portY: 0.19 * S,
        slewY: 0.44 * S,
        rSlew: 0.78 * S,
        deckH: 0.24 * S,
        deckW: 1.28 * S,
        deckD: 1.44 * S,
        cradleX: 0.46 * S,
        cheekH: 0.84 * S,
        trunnionLocalY: 0.68 * S,
        trunnionLocalZ: 0.08 * S,
        breechW: 0.68 * S,
        breechH: 0.56 * S,
        breechD: 0.92 * S,
        barrelLen: 1.72 * barrelLength * S,
        rBarrel: 0.165 * S,
        rRing: 0.255 * S,
        rCore: 0.13 * S,
        rDial: 0.135 * S,
        rDish: 0.24 * S,
        recoilStroke: 0.28 * S,
        ringCount,
        hasShieldFins
    });

    const matBase = makeMat('mat_osc_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_osc_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.55,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_osc_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_osc_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSlewGear = makeMat('mat_osc_slew_gear', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRotorRing = makeMat('mat_osc_rotor_ring', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_osc_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.68, depthWrite: false
    });
    const matGlow = makeMat('mat_osc_plasma_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_osc_base) matByName.mat_osc_base.color.set(p.base);
        if (matByName.mat_osc_armor) matByName.mat_osc_armor.color.set(p.armor);
        if (matByName.mat_osc_frame) matByName.mat_osc_frame.color.set(p.frame);
        if (matByName.mat_osc_hardware) matByName.mat_osc_hardware.color.set(p.hardware);
        if (matByName.mat_osc_slew_gear) matByName.mat_osc_slew_gear.color.set(p.hardware);
        if (matByName.mat_osc_rotor_ring) matByName.mat_osc_rotor_ring.color.set(p.hardware);
        if (matByName.mat_osc_plasma_core) {
            matByName.mat_osc_plasma_core.color.set(g);
            setDayEmissive(matByName.mat_osc_plasma_core, g, 0.35);
            setNightEmissive(matByName.mat_osc_plasma_core, g, 1.65);
        }
    });

    // --- 1. Stationary Armored Plinth & Geared Slew Ring (animGroup) ---
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, 0.09 * S],
        [L.rPlinth * 0.90, L.plinthH * 0.72], [L.rSlew * 1.06, L.plinthH],
        [L.rSlew * 1.06, L.plinthH + 0.04 * S], [0, L.plinthH + 0.04 * S]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('osc_armored_plinth', plinthGeo, matBase));
    animGroup.add(plinthMesh);

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.46 * S, 0.03 * S, 2, 2.45));
    const padGeo = makeRoundedBox(0.38 * S, 0.07 * S, 0.34 * S, 0.016 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.01 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang) * (L.rPlinth * 0.92);
        const cz = Math.sin(ang) * (L.rPlinth * 0.92);
        const leg = makeMesh(`osc_outrigger_${i + 1}`, outriggerGeo, matFrame);
        leg.position.set(cx, 0.13 * S, cz);
        leg.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(leg);

        const pad = makeMesh(`osc_anchor_pad_${i + 1}`, padGeo, matBase);
        pad.position.set(Math.cos(ang) * (L.rPlinth * 1.12), 0.035 * S, Math.sin(ang) * (L.rPlinth * 1.12));
        pad.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pad);

        const bolt = makeMesh(`osc_anchor_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(Math.cos(ang) * (L.rPlinth * 1.12), 0.078 * S, Math.sin(ang) * (L.rPlinth * 1.12));
        animGroup.add(bolt);
    }
    outriggerGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rSlew * 0.96, L.rSlew * 0.87, 0.48),
        0.10 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('osc_slew_ring_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, L.plinthH + 0.08 * S, 0);
    animGroup.add(slewGear);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S],
        [0.115 * S, 0.045 * S], [0.115 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`osc_power_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPlinth * 0.82), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Low-profile asymmetric service junction + status beacon below turret sweep plane
    const junctionBox = makeMesh('osc_base_junction_box', makeRoundedBox(0.30 * S, 0.18 * S, 0.22 * S, 0.02 * S, 1, 2.5), matFrame);
    junctionBox.position.set(-0.56 * S, 0.11 * S, -0.84 * S);
    const beaconDome = makeMesh('osc_base_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.56 * S, 0.22 * S, -0.84 * S);
    animGroup.add(junctionBox, beaconDome);

    // --- 2. Rotating Turret Yaw Assembly (turret_yaw_pivot) ---
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const collarGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rSlew * 0.84, -0.04 * S], [L.rSlew * 0.88, 0.06 * S], [0, 0.06 * S]
    ], 16);
    turretYaw.add(makeMesh('osc_turret_bearing_collar', collarGeo, matFrame));

    const deckMesh = markNamedPart(makeMesh(
        'osc_turret_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.045 * S, 2, 2.45)),
        matArmor
    ));
    deckMesh.position.set(0, L.deckH * 0.5 + 0.03 * S, -0.04 * S);
    turretYaw.add(deckMesh);

    const bustleMesh = markNamedPart(makeMesh(
        'osc_reactor_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.54 * S, 0.64 * S, 0.045 * S, 2, 2.4, 0.92)),
        matArmor
    ));
    bustleMesh.position.set(0, L.deckH + 0.27 * S, -0.58 * S);
    turretYaw.add(bustleMesh);

    // Rear heat-sink radiator fins & localized plasma sight-glass strips (back_34 detail)
    const radFinGeo = makeRoundedBox(0.84 * S, 0.036 * S, 0.09 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`osc_rear_radiator_fin_${f + 1}`, radFinGeo, matFrame);
        fin.position.set(0, L.deckH + 0.14 * S + f * 0.095 * S, -0.90 * S);
        turretYaw.add(fin);
    }
    radFinGeo.dispose();

    const sightGeo = makeRoundedBox(0.055 * S, 0.34 * S, 0.045 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const strip = makeMesh(`osc_bustle_coolant_strip_${sgn > 0 ? 'l' : 'r'}`, sightGeo, matGlow, false);
        strip.position.set(sgn * 0.38 * S, L.deckH + 0.28 * S, -0.90 * S);
        turretYaw.add(strip);
    }
    sightGeo.dispose();

    // Top-down detail: circular pressure/charge gauge dial + dorsal hatch louvers
    const dialHousingGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.12, 0.05 * S], [L.rDial, 0.07 * S], [0, 0.07 * S]
    ], 16);
    const dialHousing = makeMesh('osc_charge_dial_housing', dialHousingGeo, matFrame);
    dialHousing.position.set(-0.28 * S, L.deckH + 0.53 * S, -0.58 * S);
    turretYaw.add(dialHousing);

    const matDialDecal = makeCanvasDecal('mat_osc_charge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.75, Math.PI * 2.05);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('osc_charge_dial_face', dialHousing, matDialDecal, [L.rDial * 1.76, L.rDial * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    const hatchMesh = makeMesh('osc_dorsal_access_hatch', makeRoundedBox(0.36 * S, 0.045 * S, 0.34 * S, 0.015 * S, 1, 2.5), matFrame);
    hatchMesh.position.set(0.24 * S, L.deckH + 0.55 * S, -0.58 * S);
    turretYaw.add(hatchMesh);

    // Twin armored trunnion cheek stanchions + recessed side bays
    const cheekPts = [
        [-0.44 * S, 0], [0.46 * S, 0], [0.32 * S, L.cheekH], [-0.26 * S, L.cheekH]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.16 * S, 0.022 * S, { axis: 'x', bevelSegments: 2 }));
    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.12 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`osc_trunnion_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cradleX, L.deckH + 0.01 * S, L.trunnionLocalZ);
        turretYaw.add(cheek);

        const recess = makeMesh(
            `osc_cheek_intake_${tag}`,
            makeRecessedPanel(0.055 * S, 0.30 * S, 0.38 * S, 0.045 * S, 0.03 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        recess.position.set(sgn * (L.cradleX + 0.075 * S), L.deckH + 0.28 * S, L.trunnionLocalZ);
        turretYaw.add(recess);

        const cap = makeMesh(`osc_trunnion_cap_${tag}`, hubCapGeo, matHardware);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleX + 0.07 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    hubCapGeo.dispose();

    // Stencil telemetry decal on right trunnion cheek
    const matStencil = makeCanvasDecal('mat_osc_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORB-01', w * 0.5, h * 0.56, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HV-PLASMA', w * 0.5, h * 0.84, w * 0.86);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    const rightCheek = turretYaw.getObjectByName('osc_trunnion_cheek_r');
    if (rightCheek) {
        mountSurfaceDecal('osc_side_stencil_decal', rightCheek, matStencil, [0.34 * S, 0.17 * S], {
            face: '-x', offsetUV: [0, 0.22 * S], surfaceOffset: 0.005 * S, parent: turretYaw
        });
    }

    // Hero Asymmetry: Left-side orbital targeting radar dish & sensor mast (rotates with turretYaw)
    const mastPost = makeMesh('osc_radar_mast_post', makeRoundedBox(0.11 * S, 0.34 * S, 0.11 * S, 0.02 * S, 1, 2.5), matFrame);
    mastPost.position.set(L.cradleX + 0.04 * S, L.deckH + L.cheekH + 0.12 * S, -0.10 * S);
    turretYaw.add(mastPost);

    const dishGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0], [L.rDish * 0.72, 0.055 * S],
        [L.rDish, 0.11 * S], [L.rDish * 0.90, 0.12 * S], [0.04 * S, 0.03 * S], [0, 0.03 * S]
    ], 16);
    dishGeo.rotateX(Math.PI * 0.5);
    const radarDish = markNamedPart(makeMesh('osc_targeting_radar_dish', dishGeo, matArmor));
    radarDish.position.set(L.cradleX + 0.04 * S, L.deckH + L.cheekH + 0.32 * S, -0.06 * S);
    radarDish.rotation.x = -0.35;
    turretYaw.add(radarDish);

    const radarFeed = makeMesh('osc_radar_feed_horn', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlass, false);
    radarFeed.position.set(L.cradleX + 0.04 * S, L.deckH + L.cheekH + 0.37 * S, 0.08 * S);
    turretYaw.add(radarFeed);

    // --- 3. Barrel Pitch & Recoil Superweapon Assembly ---
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 10] }
    }));
    const barrelOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-0.36, 0, 0] });

    const breechMesh = markNamedPart(makeMesh(
        'osc_cannon_breech',
        bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechD, 0.05 * S, 2, 2.4)),
        matArmor
    ));
    breechMesh.position.set(0, 0.02 * S, 0.02 * S);
    barrelOffset.add(breechMesh);

    const breechSpine = makeMesh('osc_breech_dorsal_spine', makeRoundedBox(0.32 * S, 0.14 * S, 0.78 * S, 0.028 * S, 2, 2.5), matFrame);
    breechSpine.position.set(0, L.breechH * 0.5 + 0.05 * S, 0.04 * S);
    barrelOffset.add(breechSpine);

    // Standard energy core node (core_pivot) inside breech fusion chamber
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelOffset, [0, 0.06 * S, -0.36 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rCore * 0.75, -0.10 * S], [L.rCore, 0],
        [L.rCore * 0.75, 0.10 * S], [0, 0.18 * S]
    ], 10);
    coreCrystalGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('osc_fusion_core_crystal', coreCrystalGeo, matGlow, false)));

    const coreCageGeo = makeRoundedBox(0.05 * S, 0.05 * S, 0.34 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rib = makeMesh(`osc_core_guard_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, coreCageGeo, matFrame);
            rib.position.set(sx * 0.16 * S, 0.06 * S + sy * 0.15 * S, -0.36 * S);
            barrelOffset.add(rib);
        }
    }
    coreCageGeo.dispose();

    // Twin telescoping hydraulic elevation actuators bridging turretYaw -> barrelOffset
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `osc_elev_piston_${tag}`,
            turretYaw, [sgn * 0.24 * S, L.deckH + 0.08 * S, 0.52 * S],
            barrelOffset, [sgn * 0.24 * S, -0.22 * S, 0.42 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matFrame, rod: matHardware },
            { maxStrokeRatio: 1.5 }
        );
    }

    // Structural toggle: Armored blast-shield wing fins + side plasma capacitor pods
    if (L.hasShieldFins) {
        const finPts = [[0, -0.22 * S], [0.46 * S, -0.14 * S], [0.36 * S, 0.24 * S], [0, 0.20 * S]];
        const shieldFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.055 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
        const capTankGeo = makeLatheProfile([
            [0, -0.26 * S], [0.095 * S, -0.26 * S], [0.11 * S, -0.18 * S],
            [0.11 * S, 0.18 * S], [0.095 * S, 0.26 * S], [0, 0.26 * S]
        ], 12);
        capTankGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fin = markNamedPart(makeMesh(`osc_blast_shield_fin_${tag}`, shieldFinGeo, matArmor));
            fin.position.set(sgn * (L.breechW * 0.48), 0.08 * S, 0.18 * S);
            if (sgn < 0) fin.rotation.y = Math.PI;
            fin.rotation.z = sgn * 0.28;
            barrelOffset.add(fin);

            const tank = makeMesh(`osc_capacitor_tank_${tag}`, capTankGeo, matFrame);
            tank.position.set(sgn * (L.breechW * 0.56), -0.10 * S, -0.12 * S);
            barrelOffset.add(tank);

            makeStrutBetween(
                `osc_tank_bracket_${tag}`,
                [sgn * (L.breechW * 0.44), -0.10 * S, -0.12 * S],
                [sgn * (L.breechW * 0.56), -0.10 * S, -0.12 * S],
                0.036 * S, matHardware, { parent: barrelOffset }
            );
        }
        shieldFinGeo.dispose();
        capTankGeo.dispose();
    }

    // --- 4. Prismatic Recoil Barrel & Spinning Magnetic Accelerator Ring ---
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelOffset, [0, 0.02 * S, 0.44 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelTubeGeo = makeLatheProfile([
        [0, -0.12 * S], [L.rBarrel * 1.24, -0.12 * S], [L.rBarrel * 1.24, 0.18 * S],
        [L.rBarrel, 0.24 * S], [L.rBarrel * 0.92, L.barrelLen - 0.16 * S],
        [L.rBarrel * 1.18, L.barrelLen - 0.08 * S], [L.rBarrel * 1.18, L.barrelLen],
        [L.rBarrel * 0.72, L.barrelLen], [0, L.barrelLen - 0.06 * S]
    ], 16);
    barrelTubeGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('osc_main_barrel_tube', barrelTubeGeo, matFrame)));

    // Twin upper/lower magnetic railgun spars along +Z
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, L.barrelLen * 0.94, 0.02 * S, 2, 2.5));
    for (const sy of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`osc_accel_rail_${sy > 0 ? 'top' : 'bot'}`, railGeo, matArmor));
        rail.position.set(0, sy * (L.rBarrel + 0.055 * S), L.barrelLen * 0.48);
        recoilPivot.add(rail);
    }
    railGeo.dispose();

    // Variable magnetic accelerator focus coils (ringCount: 2..4)
    const coilOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S], [L.rRing, -0.055 * S], [L.rRing * 1.06, -0.02 * S],
        [L.rRing * 1.06, 0.02 * S], [L.rRing, 0.055 * S], [0, 0.055 * S]
    ], 12));
    coilOuterGeo.rotateX(Math.PI * 0.5);
    const coilGlowGeo = new THREE.TorusGeometry(L.rBarrel * 1.08, 0.018 * S, 8, 18);
    for (let r = 0; r < L.ringCount; r++) {
        const frac = (r + 1) / (L.ringCount + 1);
        const zPos = 0.22 * S + frac * (L.barrelLen - 0.42 * S);
        const coil = makeMesh(`osc_focus_coil_${r + 1}`, coilOuterGeo, matArmor);
        coil.position.set(0, 0, zPos);
        recoilPivot.add(coil);

        const glowBand = makeMesh(`osc_coil_glow_${r + 1}`, coilGlowGeo, matGlow, false);
        glowBand.position.set(0, 0, zPos + 0.06 * S);
        recoilPivot.add(glowBand);
    }
    coilOuterGeo.dispose();
    coilGlowGeo.dispose();

    // Concentric spinning magnetic rotor ring (aoAxis: 'radial_z' via matRotorRing)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', recoilPivot, [0, 0, L.barrelLen * 0.52], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rRing * 1.16, L.rRing * 0.98, 0.44),
        0.075 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('osc_magnetic_rotor_ring', rotorCogGeo, matRotorRing)));

    // Flared muzzle emitter emitter ring
    const muzzleCrown = makeMesh(
        'osc_muzzle_emitter_ring',
        new THREE.TorusGeometry(L.rBarrel * 0.96, 0.028 * S, 8, 16),
        matGlow, false
    );
    muzzleCrown.position.set(0, 0, L.barrelLen + 0.01 * S);
    recoilPivot.add(muzzleCrown);

    // --- 5. Standard Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.rPlinth * 1.04, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPlinth * 1.04, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinthMesh, { name: 'col_osc_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, bustleMesh], { name: 'col_osc_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_osc_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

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