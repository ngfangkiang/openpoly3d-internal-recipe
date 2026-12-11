// Asset: alien_plasma_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + core_pivot + ring_outer_pivot)
// Proportions: vinyl_chibi alien defense turret with octagonal basalt plinth, armored carapace & plasma emitter array

export const meta = {
    id: 'alien_plasma_turret',
    name: 'Alien Plasma Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'plasma_emitter', 'night_beacon', 'pipe_ports'],
    sceneTags: ['alien', 'plasma', 'turret', 'tower_defense', 'scifi', 'exoplanet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_chitin', options: ['void_chitin', 'solar_obsidian', 'jade_xeno'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasShieldFinArray: { type: 'boolean', group: 'structure', default: true },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.65, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Void Twin-Plasma', values: { colorway: 'void_chitin', accentColor: '', barrelCount: 2, hasShieldFinArray: true, pedestalHeight: 1.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Plasma Lance', values: { colorway: 'solar_obsidian', accentColor: '', barrelCount: 1, hasShieldFinArray: false, pedestalHeight: 0.95, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Tri-Cannon Spire', values: { colorway: 'jade_xeno', accentColor: '', barrelCount: 3, hasShieldFinArray: true, pedestalHeight: 1.65, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Overcharged Night Watch', values: { colorway: 'void_chitin', accentColor: '#00E5FF', barrelCount: 2, hasShieldFinArray: true, pedestalHeight: 1.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unshielded Tri-Battery', values: { colorway: 'solar_obsidian', accentColor: '#FF3B6B', barrelCount: 3, hasShieldFinArray: false, pedestalHeight: 1.1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_shield_pylon', 'exoplanet_plasma_conduit', 'xeno_radar_spire', 'plasma_bolt_projectile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        buildTelescopingPiston, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_chitin', 'solar_obsidian', 'jade_xeno'], 'void_chitin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 3, 2);
    const hasShieldFinArray = options.hasShieldFinArray !== undefined ? Boolean(options.hasShieldFinArray) : true;
    const pedestalHeight = clamp(options.pedestalHeight, 0.95, 1.65, 1.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasShieldFinArray, pedestalHeight, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        void_chitin: { carapace: '#3B2F63', frame: '#252936', alloy: '#D4A24C', stone: '#444A58', glow: '#00E5FF', glass: '#7CE8FF' },
        solar_obsidian: { carapace: '#2D313D', frame: '#1E212B', alloy: '#E09A48', stone: '#4B464E', glow: '#FF9E2C', glass: '#FFD18C' },
        jade_xeno: { carapace: '#245852', frame: '#1D2D30', alloy: '#C6D4DF', stone: '#3F4C4C', glow: '#4DF2A1', glass: '#9EFFCE' }
    };
    const pal = PALETTES[colorway] || PALETTES.void_chitin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.34 * S;
    const pylonH = pedestalHeight * S;
    const slewH = 0.22 * S;
    const yawY = plinthH + pylonH + slewH - 0.04 * S;

    const L = strictLayout({
        S,
        barrelCount,
        plinthH,
        rPlinth: 1.48 * S,
        rPlinthTop: 1.18 * S,
        pylonW: 1.12 * S,
        pylonH,
        pylonD: 1.12 * S,
        rSlew: 0.64 * S,
        slewH,
        yawY,
        turntableH: 0.24 * S,
        trunnionRelY: 0.56 * S,
        trunnionRelZ: 0.14 * S,
        cradleHalfW: 0.56 * S,
        receiverW: 0.78 * S,
        receiverH: 0.44 * S,
        receiverD: 0.96 * S,
        breechFwdZ: 0.46 * S,
        barrelLen: (barrelCount === 1 ? 1.56 : 1.38) * S,
        rBarrel: (barrelCount === 1 ? 0.145 : barrelCount === 2 ? 0.112 : 0.094) * S,
        recoilStroke: 0.24 * S,
        rCore: 0.24 * S,
        rRing: 0.36 * S
    });

    const matStone = makeMat('mat_turret_basalt', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matCarapace = makeMat('mat_turret_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.42, metalness: 0.16, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_turret_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.58, metalness: 0.28, microKind: 'metal'
    });
    const matAlloy = makeMat('mat_turret_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorAlloy = makeMat('mat_turret_rotor_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matPlasma = makeMat('mat_turret_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matPlasma, { pulseHz: 1.25, pulseAmpRange: [0.85, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_chitin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_carapace) matByName.mat_turret_carapace.color.set(p.carapace);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.frame);
        if (matByName.mat_turret_alloy) matByName.mat_turret_alloy.color.set(p.alloy);
        if (matByName.mat_turret_rotor_alloy) matByName.mat_turret_rotor_alloy.color.set(p.alloy);
        if (matByName.mat_turret_basalt) matByName.mat_turret_basalt.color.set(p.stone);
        if (matByName.mat_turret_glass) matByName.mat_turret_glass.color.set(p.glass);
        if (matByName.mat_turret_plasma) {
            matByName.mat_turret_plasma.color.set(g);
            setDayEmissive(matByName.mat_turret_plasma, g, 0.42);
            setNightEmissive(matByName.mat_turret_plasma, g, 1.65);
        }
    });

    // ---- 1. Static Octagonal Basalt Plinth & Tapered Alien Pylon ----
    const octPts = (r) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const plinthBotGeo = makeBeveledExtrude(octPts(L.rPlinth), L.plinthH * 0.62, 0.04 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 });
    const plinthBot = markNamedPart(makeMesh('turret_plinth_base', plinthBotGeo, matStone));
    plinthBot.position.set(0, L.plinthH * 0.31, 0);
    animGroup.add(plinthBot);
    plinthBotGeo.dispose();

    const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinthTop), L.plinthH * 0.42, 0.03 * S, { axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2 }));
    const plinthTop = markNamedPart(makeMesh('turret_plinth_deck', plinthTopGeo, matFrame));
    plinthTop.position.set(0, L.plinthH * 0.78, 0);
    animGroup.add(plinthTop);
    plinthTopGeo.dispose();

    const pylonBotY = L.plinthH - 0.02 * S;
    const pylonShaft = markNamedPart(makeMesh('turret_pylon_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.08 * S, 2, 2.45, 0.84)), matCarapace));
    pylonShaft.position.set(0, pylonBotY + L.pylonH * 0.5, 0);
    animGroup.add(pylonShaft);

    // 4 Radial Buttress Claws gripping the basalt plinth (clamped inside plinth footprint)
    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.56 * S, 0.54 * S, 0.04 * S, 2, 2.5, 0.72));
    const boltGeo = makeRoundedBox(0.08 * S, 0.06 * S, 0.08 * S, 0.015 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.sin(ang) * (L.rPlinthTop * 0.72);
        const cz = Math.cos(ang) * (L.rPlinthTop * 0.72);
        const claw = makeMesh(`pylon_buttress_${i + 1}`, clawGeo, matFrame);
        claw.position.set(cx, L.plinthH + 0.24 * S, cz);
        claw.rotation.y = ang;
        animGroup.add(claw);

        const bolt = makeMesh(`plinth_anchor_bolt_${i + 1}`, boltGeo, matAlloy);
        bolt.position.set(Math.sin(ang) * (L.rPlinth * 0.84), L.plinthH * 0.62 + 0.02 * S, Math.cos(ang) * (L.rPlinth * 0.84));
        bolt.rotation.y = ang;
        animGroup.add(bolt);

        makeStrutBetween(
            `pylon_brace_${i + 1}`,
            [Math.sin(ang) * (L.pylonW * 0.42), pylonBotY + L.pylonH * 0.72, Math.cos(ang) * (L.pylonD * 0.42)],
            [cx, L.plinthH + 0.36 * S, cz],
            0.055 * S, matAlloy, { parent: animGroup, embed: 0.03 * S }
        );
    }
    clawGeo.dispose();
    boltGeo.dispose();

    // Front recessed alien glyph hatch mounted proud of tapered pylon face
    const hatchH = Math.min(0.58 * S, L.pylonH * 0.56);
    const hatchGeo = makeRecessedPanel(0.46 * S, hatchH, 0.14 * S, 0.06 * S, 0.07 * S, 0.015 * S);
    const hatchMesh = markNamedPart(makeMesh('pylon_access_hatch', hatchGeo, matFrame));
    mountOnBounds(hatchMesh, pylonShaft, '+z', 0.02 * S, [0, -0.04 * S, 0], animGroup);
    hatchGeo.dispose();

    const glyphDecalMat = makeCanvasDecal('mat_alien_glyph_panel', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#141824', primaryColor: pal.alloy, accentColor: glowHex });
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('XENO-IV', w * 0.5, h * 0.86, w * 0.76);
    }, { width: 512, height: 512, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('pylon_glyph_decal', hatchMesh, glyphDecalMat, [0.30 * S, hatchH * 0.68], {
        face: '+z', insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Hero Asymmetric Base Ancillaries (strictly below yawY - 0.18*S for 360-deg turret sweep safety)
    const capPodX = -L.rPlinthTop * 0.66;
    const capPodH = Math.min(0.62 * S, L.pylonH * 0.58);
    const capPod = markNamedPart(makeMesh('base_capacitor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, capPodH, 0.42 * S, 0.05 * S, 2, 2.45)), matCarapace));
    capPod.position.set(capPodX, L.plinthH + capPodH * 0.5 - 0.02 * S, 0);
    animGroup.add(capPod);

    const capCoreGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.12 * S, 0.12 * S], [0.09 * S, 0.16 * S], [0, 0.16 * S]], 12);
    const capCore = makeMesh('base_capacitor_cell', capCoreGeo, matPlasma, false);
    capCore.position.set(capPodX, L.plinthH + capPodH - 0.02 * S, 0);
    animGroup.add(capCore);
    capCoreGeo.dispose();

    const conduitPts = [
        [capPodX + 0.12 * S, L.plinthH + capPodH * 0.68, 0.10 * S],
        [capPodX + 0.24 * S, L.plinthH + capPodH * 0.85, 0.18 * S],
        [-L.pylonW * 0.40, L.plinthH + capPodH * 0.78, 0.12 * S]
    ];
    const conduitMesh = makeMesh('base_energy_conduit', makeTaperedTube(conduitPts, [0.048 * S, 0.044 * S, 0.048 * S], 12, 8), matAlloy);
    animGroup.add(conduitMesh);

    const crystalGeo = makeFaceted(makeLatheProfile([[0, 0], [0.10 * S, 0.04 * S], [0.08 * S, 0.26 * S], [0, 0.40 * S]], 6));
    const crys1 = makeMesh('plinth_xeno_crystal_1', crystalGeo, matPlasma, false);
    crys1.position.set(L.rPlinthTop * 0.68, L.plinthH - 0.02 * S, -L.rPlinthTop * 0.52);
    crys1.rotation.set(-0.18, 0.4, -0.22);
    const crys2 = makeMesh('plinth_xeno_crystal_2', crystalGeo, matPlasma, false);
    crys2.position.set(L.rPlinthTop * 0.56, L.plinthH - 0.02 * S, -L.rPlinthTop * 0.66);
    crys2.scale.set(0.68, 0.68, 0.68);
    crys2.rotation.set(-0.28, -0.5, 0.18);
    animGroup.add(crys1, crys2);
    crystalGeo.dispose();

    // Slew-Ring Bearing Collar
    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.12, 0.06 * S],
        [L.rSlew * 0.96, 0.09 * S], [L.rSlew * 0.96, L.slewH - 0.04 * S],
        [L.rSlew * 1.04, L.slewH], [0, L.slewH]
    ], 18);
    const slewRing = markNamedPart(makeMesh('turret_slew_bearing', slewGeo, matAlloy));
    slewRing.position.set(0, pylonBotY + L.pylonH - 0.03 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // ---- 2. Turret Yaw Pivot (360-deg Rotary Deck, Cradle, Reactor Core & Shields) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.08, 0], [L.rSlew * 1.16, 0.08 * S],
        [L.rSlew * 1.12, L.turntableH], [0, L.turntableH]
    ], 18);
    const turntable = markNamedPart(makeMesh('turret_yaw_deck', deckGeo, matFrame));
    turretYaw.add(turntable);
    deckGeo.dispose();

    // Twin U-Cradle Trunnion Cheeks
    const cheekPts = [
        [-0.36 * S, 0.06 * S], [0.42 * S, 0.06 * S],
        [0.48 * S, L.trunnionRelY + 0.14 * S], [0.18 * S, L.trunnionRelY + 0.24 * S],
        [-0.24 * S, L.trunnionRelY + 0.18 * S], [-0.46 * S, 0.26 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.16 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, -0.05 * S], [0.15 * S, -0.05 * S], [0.13 * S, 0.05 * S], [0, 0.05 * S]], 12);
    trunnionCapGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matCarapace));
        cheek.position.set(sgn * L.cradleHalfW, 0, 0);
        turretYaw.add(cheek);

        const cap = makeMesh(`trunnion_hub_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matAlloy);
        cap.position.set(sgn * (L.cradleHalfW + 0.08 * S), L.trunnionRelY, L.trunnionRelZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear Carapace Bustle & Spinning Plasma Reactor Core (Back-3/4 Polish)
    const bustle = markNamedPart(makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.54 * S, 0.72 * S, 0.09 * S, 2, 2.35, 0.88)), matCarapace));
    bustle.position.set(0, L.turntableH + 0.24 * S, -0.46 * S);
    turretYaw.add(bustle);

    const ventGeo = makeRoundedBox(0.68 * S, 0.045 * S, 0.10 * S, 0.012 * S, 1, 2.5);
    for (let v = 0; v < 3; v++) {
        const vent = makeMesh(`turret_rear_vent_${v + 1}`, ventGeo, matAlloy);
        vent.position.set(0, L.turntableH + 0.12 * S + v * 0.11 * S, -0.82 * S);
        turretYaw.add(vent);
    }
    ventGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.turntableH + 0.62 * S, -0.46 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    corePivot.add(markNamedPart(makeMesh('plasma_reactor_core', coreGeo, matPlasma, false)));
    coreGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [0.02 * S, -0.14 * S], [L.rCore * 1.24, -0.10 * S],
        [L.rCore * 1.32, 0.06 * S], [L.rCore * 0.88, 0.24 * S], [0, 0.28 * S]
    ], 16);
    const coreShroud = makeMesh('plasma_core_shroud', shroudGeo, matGlass, false);
    coreShroud.position.set(0, L.turntableH + 0.62 * S, -0.46 * S);
    turretYaw.add(coreShroud);
    shroudGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYaw, [0, L.turntableH + 0.62 * S, -0.46 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.036 * S, 8, 20);
    ringGeo.rotateX(Math.PI * 0.5);
    ringPivot.add(markNamedPart(makeMesh('plasma_containment_ring', ringGeo, matRotorAlloy)));
    ringGeo.dispose();

    const lugGeo = makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const lug = makeMesh(`containment_ring_lug_${k + 1}`, lugGeo, matPlasma, false);
        lug.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
        lug.rotation.y = -a;
        ringPivot.add(lug);
    }
    lugGeo.dispose();

    // Twin Braided Plasma Feed Hoses (Rear Bustle -> Trunnion Cheeks)
    for (const sgn of [-1, 1]) {
        const hosePts = [
            [sgn * 0.36 * S, L.turntableH + 0.44 * S, -0.46 * S],
            [sgn * 0.58 * S, L.turntableH + 0.46 * S, -0.20 * S],
            [sgn * (L.cradleHalfW - 0.04 * S), L.trunnionRelY - 0.14 * S, 0.04 * S]
        ];
        turretYaw.add(makeMesh(`turret_plasma_hose_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hosePts, 0.044 * S, 12, 8), matFrame));
    }

    // Asymmetric Targeting Sensor Pod on +X Cheek (rotates with turretYaw)
    const sensorPod = markNamedPart(makeMesh('turret_targeting_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.44 * S, 0.045 * S, 2, 2.4)), matCarapace));
    sensorPod.position.set(L.cradleHalfW + 0.18 * S, L.trunnionRelY + 0.16 * S, -0.06 * S);
    turretYaw.add(sensorPod);

    const opticGeo = new THREE.SphereGeometry(0.085 * S, 12, 10);
    const opticLens = makeMesh('turret_optic_eye', opticGeo, matPlasma, false);
    opticLens.position.set(L.cradleHalfW + 0.18 * S, L.trunnionRelY + 0.16 * S, 0.16 * S);
    turretYaw.add(opticLens);
    opticGeo.dispose();

    makeStrutBetween(
        'turret_sensor_antenna',
        [L.cradleHalfW + 0.18 * S, L.trunnionRelY + 0.28 * S, -0.18 * S],
        [L.cradleHalfW + 0.26 * S, L.trunnionRelY + 0.72 * S, -0.34 * S],
        [0.026 * S, 0.012 * S], matAlloy, { parent: turretYaw, embed: 0.03 * S }
    );

    // Optional Armored Side Shield Fins & Dorsal Stabilizer Crest
    if (hasShieldFinArray) {
        const shieldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.76 * S, 0.56 * S, 0.075 * S, 0.28, 0.16, { segX: 8, segY: 6, oval: 0.22 }));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`turret_shield_fin_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matCarapace));
            shield.position.set(sgn * (L.cradleHalfW + 0.28 * S), L.trunnionRelY - 0.04 * S, 0.24 * S);
            shield.rotation.set(0, sgn * (Math.PI * 0.5 - 0.26), 0);
            turretYaw.add(shield);

            makeStrutBetween(
                `turret_shield_arm_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.cradleHalfW + 0.04 * S), L.trunnionRelY - 0.08 * S, 0.14 * S],
                [sgn * (L.cradleHalfW + 0.26 * S), L.trunnionRelY - 0.04 * S, 0.22 * S],
                0.042 * S, matAlloy, { parent: turretYaw, embed: 0.03 * S }
            );
        }
        shieldGeo.dispose();

        const crestPts = [
            [-0.42 * S, 0], [0.24 * S, 0], [0.06 * S, 0.42 * S], [-0.58 * S, 0.52 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.08 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
        const dorsalCrest = markNamedPart(makeMesh('turret_dorsal_crest', crestGeo, matCarapace));
        dorsalCrest.position.set(0, L.turntableH + 0.48 * S, -0.68 * S);
        turretYaw.add(dorsalCrest);
        crestGeo.dispose();
    }

    // ---- 3. Barrel Pitch Pivot (Receiver Breech, Top Targeting HUD & Pistons) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionRelY, L.trunnionRelZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));

    const receiver = markNamedPart(makeMesh('turret_breech_receiver', bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.075 * S, 2, 2.35)), matCarapace));
    receiver.position.set(0, 0, -0.02 * S);
    barrelPitch.add(receiver);

    const topRail = makeMesh('receiver_capacitor_rail', makeRoundedBox(0.32 * S, 0.11 * S, 0.72 * S, 0.025 * S, 2, 2.5), matFrame);
    topRail.position.set(0, L.receiverH * 0.5 + 0.03 * S, -0.04 * S);
    barrelPitch.add(topRail);

    const hudDecalMat = makeCanvasDecal('mat_turret_top_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121826';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.alloy;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LOCK', w * 0.5, h * 0.86, w * 0.72);
    }, { width: 256, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('receiver_top_hud_decal', topRail, hudDecalMat, [0.22 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: barrelPitch
    });

    // Twin Coupled Telescoping Pitch Actuators (turretYaw -> barrelPitch)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `pitch_actuator_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw, [sgn * 0.32 * S, L.turntableH + 0.04 * S, 0.34 * S],
            barrelPitch, [sgn * 0.30 * S, -L.receiverH * 0.42, 0.26 * S],
            [0.042 * S, 0.024 * S],
            { cylinder: matFrame, rod: matAlloy },
            { embed: 0.025 * S, maxStrokeRatio: 1.75 }
        );
    }

    // ---- 4. Recoil Prismatic Slide Pivot & Sculpted Plasma Barrels ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.breechFwdZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));

    const barrelOffsets = [];
    if (L.barrelCount === 1) {
        barrelOffsets.push([0, 0]);
    } else if (L.barrelCount === 2) {
        barrelOffsets.push([-0.21 * S, 0], [0.21 * S, 0]);
    } else {
        const rTri = 0.195 * S;
        for (let b = 0; b < 3; b++) {
            const ang = Math.PI * 0.5 + b * (Math.PI * 2 / 3);
            barrelOffsets.push([Math.cos(ang) * rTri, Math.sin(ang) * rTri]);
        }
    }

    const barrelLatheGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rBarrel * 1.18, -0.06 * S], [L.rBarrel * 1.18, 0.14 * S],
        [L.rBarrel * 0.96, 0.18 * S], [L.rBarrel * 0.88, L.barrelLen * 0.78],
        [L.rBarrel * 1.14, L.barrelLen * 0.88], [L.rBarrel * 1.02, L.barrelLen], [0, L.barrelLen]
    ], 14);
    barrelLatheGeo.rotateX(Math.PI * 0.5);

    const coilGeo = new THREE.TorusGeometry(L.rBarrel * 1.18, 0.026 * S, 8, 16);
    const muzzleGlowGeo = new THREE.CylinderGeometry(L.rBarrel * 0.62, L.rBarrel * 0.62, 0.04 * S, 12);
    muzzleGlowGeo.rotateX(Math.PI * 0.5);
    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, L.barrelLen * 0.72, 0.014 * S, 1, 2.5));

    barrelOffsets.forEach(([bx, by], idx) => {
        const tag = idx + 1;
        const barrel = markNamedPart(makeMesh(`plasma_barrel_${tag}`, barrelLatheGeo, matFrame));
        barrel.position.set(bx, by, 0);
        recoilPivot.add(barrel);

        for (let c = 0; c < 3; c++) {
            const coil = makeMesh(`plasma_coil_${tag}_${c + 1}`, coilGeo, c === 1 ? matPlasma : matAlloy, c !== 1);
            coil.position.set(bx, by, (0.28 + c * 0.30) * L.barrelLen);
            recoilPivot.add(coil);
        }

        for (const py of [-1, 1]) {
            const prong = makeMesh(`barrel_prong_${tag}_${py > 0 ? 't' : 'b'}`, prongGeo, matCarapace);
            prong.position.set(bx, by + py * (L.rBarrel + 0.036 * S), L.barrelLen * 0.56);
            recoilPivot.add(prong);
        }

        const mGlow = makeMesh(`barrel_muzzle_emitter_${tag}`, muzzleGlowGeo, matPlasma, false);
        mGlow.position.set(bx, by, L.barrelLen - 0.01 * S);
        recoilPivot.add(mGlow);
    });

    barrelLatheGeo.dispose();
    coilGeo.dispose();
    muzzleGlowGeo.dispose();
    prongGeo.dispose();

    if (L.barrelCount >= 2) {
        const clampW = L.barrelCount === 2 ? 0.64 * S : 0.58 * S;
        const clampH = L.barrelCount === 2 ? 0.28 * S : 0.56 * S;
        const clampMesh = markNamedPart(makeMesh('barrel_stabilizer_clamp', bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, 0.14 * S, 0.035 * S, 2, 2.4)), matAlloy));
        clampMesh.position.set(0, 0, L.barrelLen * 0.44);
        recoilPivot.add(clampMesh);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYaw, [0, L.turntableH + 0.96 * S, -0.46 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('port_a', animGroup, [-L.rPlinth * 0.88, L.plinthH + 0.24 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBot, pylonShaft], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turntable, bustle], { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([receiver, recoilPivot], { name: 'col_turret_barrel', type: 'capsule', axis: 'z', parentNode: barrelPitch, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}