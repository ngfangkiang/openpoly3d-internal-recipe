// Asset: alien_plasma_turret | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi alien exoplanet defense turret with 360-deg yaw, elevation cradle, prismatic recoil & spinning plasma core.
// Hierarchy: anim_root -> turret_yaw_pivot [Y] -> { core_pivot [Y], barrel_pitch_pivot [X] -> recoil_pivot [Z slide] }

export const meta = {
    id: 'alien_plasma_turret',
    name: 'Alien Plasma Turret',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'energy_core', 'night_beacon'],
    sceneTags: ['turret', 'defense_turret', 'tower_defense', 'alien', 'plasma', 'exoplanet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenon_violet', options: ['xenon_violet', 'emerald_hive', 'crimson_obelisk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasShieldFins: { type: 'boolean', group: 'structure', default: true },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Twin-Beam Xenon Turret',
            values: { colorway: 'xenon_violet', accentColor: '', barrelCount: 2, hasShieldFins: true, towerHeight: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single-Lance Pod',
            values: { colorway: 'emerald_hive', accentColor: '', barrelCount: 1, hasShieldFins: false, towerHeight: 0.85, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tri-Plasma Citadel Spire',
            values: { colorway: 'crimson_obelisk', accentColor: '', barrelCount: 3, hasShieldFins: true, towerHeight: 1.25, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Overcharged Night Sentry',
            values: { colorway: 'xenon_violet', accentColor: '#00E5FF', barrelCount: 2, hasShieldFins: true, towerHeight: 1.05, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unshielded Tri-Cannon',
            values: { colorway: 'emerald_hive', accentColor: '#FF3B6B', barrelCount: 3, hasShieldFins: false, towerHeight: 0.95, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['alien_crystal_pylon', 'alien_bio_barricade', 'alien_plasma_orb_projectile', 'alien_exoplanet_command_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenon_violet', 'emerald_hive', 'crimson_obelisk'], 'xenon_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 3, 2);
    const hasShieldFins = options.hasShieldFins !== undefined ? Boolean(options.hasShieldFins) : true;
    const towerHeight = clamp(options.towerHeight, 0.85, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasShieldFins, towerHeight, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        xenon_violet: { primary: '#4B3F6B', secondary: '#2A2F3F', metal: '#C9A45C', stone: '#545C6B', glass: '#8FD3F4', crystal: '#7C4DFF', glow: '#00E5FF' },
        emerald_hive: { primary: '#2D5E52', secondary: '#212E34', metal: '#D4B05A', stone: '#4D5856', glass: '#7CE8D8', crystal: '#00C896', glow: '#39FF9E' },
        crimson_obelisk: { primary: '#6E2D40', secondary: '#2A2633', metal: '#D89E52', stone: '#534A55', glass: '#F4A2B8', crystal: '#FF5277', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.xenon_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const pedestalH = 1.65 * towerHeight * S;
    const yawPivotY = plinthH + pedestalH + 0.14 * S;

    const L = strictLayout({
        S,
        towerHeight,
        barrelCount,
        hasShieldFins,
        rPlinthBot: 1.48 * S,
        rPlinthTop: 1.32 * S,
        plinthH,
        pedestalW: 1.18 * S,
        pedestalD: 1.18 * S,
        pedestalH,
        pedestalTaper: 0.84,
        rSlew: 0.62 * S,
        yawPivotY,
        turretW: 1.26 * S,
        turretH: 0.72 * S,
        turretD: 1.48 * S,
        cradleHalfW: 0.44 * S,
        trunnionLocalY: 0.46 * S,
        trunnionLocalZ: 0.34 * S,
        rCore: 0.18 * S,
        rDome: 0.34 * S,
        domeBaseY: 0.64 * S,
        breechW: 0.68 * S,
        breechH: 0.44 * S,
        breechD: 0.68 * S,
        barrelLen: 1.38 * S,
        rBarrel: barrelCount === 1 ? 0.135 * S : (barrelCount === 2 ? 0.105 * S : 0.088 * S),
        recoilStroke: 0.24 * S
    });

    const matStone = makeMat('mat_turret_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matPrimary = makeMat('mat_turret_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_turret_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.64, metalness: 0.16, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_turret_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSlew = makeMat('mat_turret_slew_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCrystal = makeMat('mat_turret_crystal', 'stone_mineral', {
        color: pal.crystal, roughness: 0.16, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.55
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matPlasma = makeMat('mat_turret_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matPlasma, { pulseHz: 1.35, pulseAmpRange: [0.85, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenon_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_stone) matByName.mat_turret_stone.color.set(p.stone);
        if (matByName.mat_turret_primary) matByName.mat_turret_primary.color.set(p.primary);
        if (matByName.mat_turret_secondary) matByName.mat_turret_secondary.color.set(p.secondary);
        if (matByName.mat_turret_metal) matByName.mat_turret_metal.color.set(p.metal);
        if (matByName.mat_turret_slew_ring) matByName.mat_turret_slew_ring.color.set(p.metal);
        if (matByName.mat_turret_glass) matByName.mat_turret_glass.color.set(p.glass);
        if (matByName.mat_turret_crystal) {
            matByName.mat_turret_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_turret_crystal, g, 0.14);
            setNightEmissive(matByName.mat_turret_crystal, g, 0.55);
        }
        if (matByName.mat_turret_plasma) {
            matByName.mat_turret_plasma.color.set(g);
            setDayEmissive(matByName.mat_turret_plasma, g, 0.42);
            setNightEmissive(matByName.mat_turret_plasma, g, 1.65);
        }
    });

    // 1. Grounded Exoplanet Octagonal Plinth & Anchor Buttresses
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, 0.10 * S],
        [L.rPlinthBot - 0.08 * S, 0.18 * S],
        [L.rPlinthTop, 0.18 * S],
        [L.rPlinthTop - 0.06 * S, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('turret_basalt_plinth', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const deckCollarGeo = makeLatheProfile([
        [0, 0],
        [0.92 * S, 0],
        [0.92 * S, 0.08 * S],
        [0.84 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 8);
    const deckCollar = makeMesh('turret_base_collar', deckCollarGeo, matSecondary);
    deckCollar.position.set(0, L.plinthH - 0.015 * S, 0);
    deckCollar.rotation.y = Math.PI / 8;
    animGroup.add(deckCollar);

    const pedestalMesh = markNamedPart(makeMesh(
        'turret_pedestal_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.09 * S, 2, 2.4, L.pedestalTaper)),
        matPrimary
    ));
    pedestalMesh.position.set(0, L.plinthH + L.pedestalH * 0.5 - 0.02 * S, 0);
    animGroup.add(pedestalMesh);

    // 4 Splayed Anchor Buttresses strictly clamped inside plinth
    const buttressPts = [
        [0.0, 0.0],
        [0.54 * S, 0.0],
        [0.46 * S, 0.22 * S],
        [0.24 * S, 0.52 * S],
        [0.08 * S, 0.92 * S * towerHeight],
        [0.0, 0.96 * S * towerHeight]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.22 * S, 0.024 * S, { axis: 'z', bevelSegments: 2 }));
    const footPadGeo = makeRoundedBox(0.28 * S, 0.09 * S, 0.28 * S, 0.02 * S, 2, 2.5);
    const buttressAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < 4; i++) {
        const ang = buttressAngles[i];
        const bGroup = new THREE.Group();
        bGroup.rotation.y = ang;
        const bMesh = makeMesh(`turret_buttress_${i + 1}`, buttressGeo, matSecondary);
        bMesh.position.set(0.46 * S, L.plinthH - 0.02 * S, 0);
        const pad = makeMesh(`turret_anchor_pad_${i + 1}`, footPadGeo, matMetal);
        pad.position.set(0.94 * S, L.plinthH + 0.025 * S, 0);
        bGroup.add(bMesh, pad);
        animGroup.add(bGroup);
    }
    buttressGeo.dispose();
    footPadGeo.dispose();

    // Recessed Front Service Hatch & Alien Glyph Decal
    const hatchMesh = markNamedPart(makeMesh(
        'turret_front_hatch',
        makeRecessedPanel(0.58 * S, 0.64 * S, 0.16 * S, 0.06 * S, 0.08 * S, 0.015 * S),
        matSecondary
    ));
    mountOnBounds(hatchMesh, pedestalMesh, '+z', 0.02 * S, [0, -0.06 * S, 0], animGroup);

    const glyphMat = makeCanvasDecal('mat_turret_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#161A26', primaryColor: pal.metal, accentColor: glowHex });
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('turret_hatch_glyph', hatchMesh, glyphMat, [0.40 * S, 0.44 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Pedestal Cooling Vents (Back-3/4 Detail)
    const ventGeo = makeRoundedBox(0.64 * S, 0.075 * S, 0.12 * S, 0.018 * S, 1, 2.5);
    for (let v = 0; v < 3; v++) {
        const vy = L.plinthH + (0.42 + v * 0.28) * towerHeight * S;
        const frac = (vy - L.plinthH) / L.pedestalH;
        const zBack = -L.pedestalD * 0.5 * (1 - (1 - L.pedestalTaper) * frac) - 0.02 * S;
        const vent = makeMesh(`turret_rear_vent_${v + 1}`, ventGeo, matSecondary);
        vent.position.set(0, vy, zBack);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // Hero Asymmetric Low-Profile Ancillaries (Strictly below yawPivotY - 0.12*S for 0 sweep clip)
    const capTankY = L.plinthH + 0.42 * S;
    const capTankX = L.pedestalW * 0.5 + 0.18 * S;
    const capTankGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.06 * S], [0.18 * S, 0.52 * S], [0.14 * S, 0.60 * S], [0, 0.60 * S]
    ], lodSeg(14, 10));
    const capTank = markNamedPart(makeMesh('turret_side_capacitor', capTankGeo, matMetal));
    capTank.position.set(capTankX, L.plinthH + 0.02 * S, 0.04 * S);
    animGroup.add(capTank);

    const capRingGeo = new THREE.TorusGeometry(0.185 * S, 0.022 * S, 8, 16);
    capRingGeo.rotateX(Math.PI * 0.5);
    const capRing = makeMesh('turret_capacitor_glow', capRingGeo, matPlasma, false);
    capRing.position.set(capTankX, capTankY, 0.04 * S);
    animGroup.add(capRing);
    capRingGeo.dispose();

    for (const dy of [0.18 * S, 0.46 * S]) {
        makeStrutBetween(
            `turret_cap_conduit_${dy > 0.3 * S ? 'top' : 'bot'}`,
            [L.pedestalW * 0.42, L.plinthH + dy, 0.04 * S],
            [capTankX, L.plinthH + dy, 0.04 * S],
            0.036 * S, matSecondary, { parent: animGroup, embed: 0.025 * S }
        );
    }

    // Opposite-Side Exoplanet Crystal Cluster (Strictly inside plinth radius)
    const crystalSpecs = [
        { pos: [-0.88 * S, L.plinthH - 0.03 * S, 0.14 * S], r: 0.11 * S, h: 0.42 * S, rot: [0.12, 0.2, 0.24] },
        { pos: [-0.98 * S, L.plinthH - 0.03 * S, -0.08 * S], r: 0.085 * S, h: 0.30 * S, rot: [-0.15, 0.8, 0.34] },
        { pos: [-0.76 * S, L.plinthH - 0.03 * S, -0.18 * S], r: 0.07 * S, h: 0.24 * S, rot: [-0.22, -0.4, 0.18] }
    ];
    for (let c = 0; c < crystalSpecs.length; c++) {
        const sp = crystalSpecs[c];
        const cGeo = makeFaceted(makeLatheProfile([
            [0, 0], [sp.r, 0], [sp.r * 0.88, sp.h * 0.68], [0, sp.h]
        ], 6));
        const cMesh = makeMesh(`turret_exo_crystal_${c + 1}`, cGeo, matCrystal);
        cMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        cMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(cMesh);
    }

    // Slew Bearing Ring
    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew, 0], [L.rSlew, 0.07 * S], [L.rSlew - 0.05 * S, 0.13 * S], [0, 0.13 * S]
    ], lodSeg(18, 12));
    const slewMesh = markNamedPart(makeMesh('turret_slew_ring', slewGeo, matSlew));
    slewMesh.position.set(0, L.yawPivotY - 0.13 * S, 0);
    animGroup.add(slewMesh);

    // 2. 360-Deg Rotary Turret Head (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const carriageDeck = markNamedPart(makeMesh(
        'turret_carriage_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, 0.24 * S, L.turretD, 0.07 * S, 2, 2.35)),
        matSecondary
    ));
    carriageDeck.position.set(0, 0.12 * S, -0.06 * S);
    turretYawPivot.add(carriageDeck);

    const carapaceHood = markNamedPart(makeMesh(
        'turret_carapace_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.94, 0.44 * S, L.turretD * 0.72, 0.10 * S, 2, 2.3, 0.84)),
        matPrimary
    ));
    carapaceHood.position.set(0, 0.42 * S, -0.24 * S);
    turretYawPivot.add(carapaceHood);

    // Twin U-Shaped Trunnion Cheek Pylons framing the Barrel Cradle
    const cheekPts = [
        [-0.36 * S, 0.0],
        [0.44 * S, 0.0],
        [0.48 * S, 0.34 * S],
        [0.24 * S, 0.56 * S],
        [-0.24 * S, 0.52 * S],
        [-0.40 * S, 0.24 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.14 * S, 0.022 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.04 * S], [0.09 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_trunnion_cheek_${side}`, cheekGeo, matPrimary);
        cheek.position.set(sgn * (L.cradleHalfW + 0.07 * S), 0.16 * S, 0.12 * S);
        const cap = makeMesh(`turret_trunnion_cap_${side}`, trunnionCapGeo, matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleHalfW + 0.13 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cheek, cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear Counterweight Plasma Battery Pack & Twin Cooling Pipes (Back-3/4 Polish)
    const rearPack = makeMesh(
        'turret_rear_powerpack',
        makeRecessedPanel(0.76 * S, 0.38 * S, 0.24 * S, 0.06 * S, 0.08 * S, 0.02 * S, { upAxis: '-z' }),
        matSecondary
    );
    rearPack.position.set(0, 0.38 * S, -L.turretD * 0.5 - 0.06 * S);
    turretYawPivot.add(rearPack);

    const rearGlowBar = makeMesh('turret_rear_charge_bar', makeRoundedBox(0.48 * S, 0.09 * S, 0.06 * S, 0.02 * S, 1, 2.5), matPlasma, false);
    rearGlowBar.position.set(0, 0.38 * S, -L.turretD * 0.5 - 0.10 * S);
    turretYawPivot.add(rearGlowBar);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `turret_rear_pipe_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.32 * S, 0.56 * S, -0.38 * S],
            [sgn * 0.32 * S, 0.44 * S, -L.turretD * 0.5 - 0.06 * S],
            0.032 * S, matMetal, { parent: turretYawPivot, embed: 0.025 * S }
        );
    }

    // Top-Down Circular Targeting Seal Decal
    const sealMat = makeCanvasDecal('mat_turret_top_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2030';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('turret_top_emblem', carapaceHood, sealMat, [0.34 * S, 0.34 * S], {
        face: '+y', shape: 'circle', offsetUV: [0, 0.30 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // 3. Dorsal Energy Core Node (core_pivot) + Containment Glass Dome
    const domeCollarGeo = makeLatheProfile([
        [0, 0], [L.rDome + 0.05 * S, 0], [L.rDome + 0.05 * S, 0.06 * S], [L.rDome, 0.09 * S], [0, 0.09 * S]
    ], lodSeg(18, 12));
    const domeCollar = makeMesh('turret_core_collar', domeCollarGeo, matMetal);
    domeCollar.position.set(0, L.domeBaseY - 0.03 * S, -0.18 * S);
    turretYawPivot.add(domeCollar);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.domeBaseY + 0.22 * S, -0.18 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 1.2 }
    }));
    const coreCrystal = markNamedPart(makeMesh(
        'turret_plasma_core',
        makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)),
        matPlasma, false
    ));
    coreCrystal.scale.set(0.85, 1.35, 0.85);
    const gimbalGeo = new THREE.TorusGeometry(L.rCore * 1.26, 0.022 * S, 8, 18);
    gimbalGeo.rotateX(Math.PI * 0.35);
    const gimbalRing = makeMesh('turret_core_gimbal', gimbalGeo, matSlew);
    corePivot.add(coreCrystal, gimbalRing);
    gimbalGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rDome, 0],
        [L.rDome * 0.96, 0.14 * S],
        [L.rDome * 0.78, 0.30 * S],
        [L.rDome * 0.44, 0.40 * S],
        [0, 0.44 * S]
    ], lodSeg(18, 12));
    const domeMesh = markNamedPart(makeMesh('turret_containment_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.domeBaseY + 0.03 * S, -0.18 * S);
    turretYawPivot.add(domeMesh);

    // Optional Structure Knob: Swept Alien Shield Fins + Asymmetric Sensor Mast
    if (L.hasShieldFins) {
        const finPts = [
            [-0.48 * S, 0.0],
            [0.36 * S, 0.04 * S],
            [0.24 * S, 0.28 * S],
            [-0.32 * S, 0.50 * S],
            [-0.64 * S, 0.36 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.075 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
        const trimRailGeo = makeRoundedBox(0.05 * S, 0.05 * S, 0.66 * S, 0.012 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const fin = markNamedPart(makeMesh(`turret_shield_fin_${side}`, finGeo, matPrimary));
            fin.position.set(sgn * (L.turretW * 0.52), 0.32 * S, -0.10 * S);
            fin.rotation.z = -sgn * 0.26;
            const rail = makeMesh(`turret_fin_trim_${side}`, trimRailGeo, matMetal);
            rail.position.set(sgn * (L.turretW * 0.56), 0.50 * S, -0.14 * S);
            rail.rotation.set(0.18, 0, -sgn * 0.26);
            turretYawPivot.add(fin, rail);
        }
        finGeo.dispose();
        trimRailGeo.dispose();

        // Asymmetric Left-Rear Sensor Mast on turret_yaw_pivot
        const mastBase = makeMesh('turret_sensor_mast_base', makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.025 * S, 1, 2.5), matMetal);
        mastBase.position.set(0.44 * S, 0.64 * S, -0.52 * S);
        turretYawPivot.add(mastBase);
        makeStrutBetween('turret_sensor_mast_rod', [0.44 * S, 0.68 * S, -0.52 * S], [0.50 * S, 1.18 * S, -0.58 * S], 0.024 * S, matMetal, { parent: turretYawPivot, embed: 0.02 * S });
        const sensorTip = makeMesh('turret_sensor_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matPlasma, false);
        sensorTip.position.set(0.50 * S, 1.21 * S, -0.58 * S);
        turretYawPivot.add(sensorTip);
    }

    // 4. Pitching Barrel Cradle (barrel_pitch_pivot) & Prismatic Recoil (recoil_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 10] }
    }));

    const breechMesh = markNamedPart(makeMesh(
        'turret_cannon_breech',
        bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechD, 0.06 * S, 2, 2.35)),
        matSecondary
    ));
    breechMesh.position.set(0, 0, 0.04 * S);
    barrelPitchPivot.add(breechMesh);

    const opticHousing = makeMesh('turret_optic_housing', makeRoundedBox(0.22 * S, 0.16 * S, 0.28 * S, 0.03 * S, 2, 2.4), matPrimary);
    opticHousing.position.set(0, L.breechH * 0.5 + 0.06 * S, 0.10 * S);
    const opticLensGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.04 * S], [0, 0.04 * S]], 12);
    opticLensGeo.rotateX(Math.PI * 0.5);
    const opticLens = makeMesh('turret_optic_lens', opticLensGeo, matPlasma, false);
    opticLens.position.set(0, L.breechH * 0.5 + 0.06 * S, 0.22 * S);
    barrelPitchPivot.add(opticHousing, opticLens);
    opticLensGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.breechD * 0.44], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Compute Multi-Barrel Offsets & Aligned Clamp Collar
    const barrelOffsets = [];
    if (L.barrelCount === 1) {
        barrelOffsets.push([0, 0]);
    } else if (L.barrelCount === 2) {
        barrelOffsets.push([-0.19 * S, 0], [0.19 * S, 0]);
    } else {
        const rTri = 0.185 * S;
        for (let b = 0; b < 3; b++) {
            const ang = Math.PI * 0.5 + (b * 2 * Math.PI) / 3;
            barrelOffsets.push([Math.cos(ang) * rTri, Math.sin(ang) * rTri]);
        }
    }

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.16, 0],
        [L.rBarrel * 1.12, L.barrelLen * 0.24],
        [L.rBarrel * 0.92, L.barrelLen * 0.78],
        [L.rBarrel * 1.18, L.barrelLen * 0.92],
        [L.rBarrel * 1.06, L.barrelLen],
        [0, L.barrelLen]
    ], lodSeg(14, 10));
    barrelGeo.rotateX(Math.PI * 0.5);

    const coilGeo = new THREE.TorusGeometry(L.rBarrel * 1.24, 0.022 * S, 8, 14);
    const muzzleGlowGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.74, 0], [L.rBarrel * 0.68, 0.06 * S], [0, 0.06 * S]
    ], 12);
    muzzleGlowGeo.rotateX(Math.PI * 0.5);

    for (let b = 0; b < barrelOffsets.length; b++) {
        const [bx, by] = barrelOffsets[b];
        const bMesh = markNamedPart(makeMesh(`turret_plasma_barrel_${b + 1}`, barrelGeo, matPrimary));
        bMesh.position.set(bx, by, -0.06 * S);
        recoilPivot.add(bMesh);

        for (let r = 0; r < 3; r++) {
            const rz = (0.28 + r * 0.30) * L.barrelLen;
            const ring = makeMesh(`turret_accel_coil_${b + 1}_${r + 1}`, coilGeo, r === 1 ? matPlasma : matMetal, r !== 1);
            ring.position.set(bx, by, rz);
            recoilPivot.add(ring);
        }

        const mGlow = makeMesh(`turret_muzzle_core_${b + 1}`, muzzleGlowGeo, matPlasma, false);
        mGlow.position.set(bx, by, L.barrelLen - 0.08 * S);
        recoilPivot.add(mGlow);
    }
    barrelGeo.dispose();
    coilGeo.dispose();
    muzzleGlowGeo.dispose();

    // Barrel Stabilizer Clamp Collar aligned with barrel count
    if (L.barrelCount === 2) {
        const clampBar = makeMesh('turret_barrel_clamp', makeRoundedBox(0.56 * S, 0.18 * S, 0.18 * S, 0.03 * S, 2, 2.4), matMetal);
        clampBar.position.set(0, 0, L.barrelLen * 0.44);
        recoilPivot.add(clampBar);
    } else if (L.barrelCount === 3) {
        const triClamp = makeMesh('turret_barrel_tri_clamp', makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.28 * S, 0.16 * S], [0, 0.16 * S]
        ], 6), matMetal);
        triClamp.rotation.x = Math.PI * 0.5;
        triClamp.rotation.y = Math.PI / 6;
        triClamp.position.set(0, 0, L.barrelLen * 0.38);
        recoilPivot.add(triClamp);
    } else {
        const lanceFinGeo = makeRoundedBox(0.045 * S, 0.38 * S, 0.56 * S, 0.012 * S, 1, 2.5);
        const lanceFin = makeMesh('turret_lance_stabilizer', lanceFinGeo, matMetal);
        lanceFin.position.set(0, 0, L.barrelLen * 0.42);
        recoilPivot.add(lanceFin);
        lanceFinGeo.dispose();
    }

    // 5. Strongly-Bound Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen - 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYawPivot, [0, L.domeBaseY + 0.48 * S, -0.18 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('port_a', animGroup, [capTankX + 0.18 * S, capTankY, 0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, pedestalMesh], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([carriageDeck, carapaceHood, domeMesh], { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrel', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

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