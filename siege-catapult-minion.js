// Asset: siege_catapult_minion | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Wheeled Siege Catapult Minion with Articulated Throwing Arm, Ratchet Winch & Hero Asymmetry

export const meta = {
    id: 'siege_catapult_minion',
    name: 'Siege Catapult Minion',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_launcher', 'articulated_arm'],
    sceneTags: ['siege', 'catapult', 'minion', 'vehicle', 'medieval', 'moba', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_legion', 'emerald_warden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.35, min: 2.05, max: 2.75, step: 0.10 },
        hasArmoredProw: { type: 'boolean', group: 'structure', default: true },
        armCocked: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blue Lane Siege', values: { colorway: 'royal_blue', accentColor: '', chassisLength: 2.35, hasArmoredProw: true, armCocked: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Catapult', values: { colorway: 'emerald_warden', accentColor: '', chassisLength: 2.05, hasArmoredProw: false, armCocked: 0.15, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson War-Rig', values: { colorway: 'crimson_legion', accentColor: '', chassisLength: 2.75, hasArmoredProw: true, armCocked: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Arcane Volley', values: { colorway: 'royal_blue', accentColor: '#00E5FF', chassisLength: 2.45, hasArmoredProw: true, armCocked: 0.70, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unarmored Fired Frame', values: { colorway: 'crimson_legion', accentColor: '#FF9E2C', chassisLength: 2.55, hasArmoredProw: false, armCocked: 0.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['melee_footman_minion', 'arcane_caster_minion', 'battering_ram_wagon', 'flaming_boulder_ammo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeFaceted,
        makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_blue', 'crimson_legion', 'emerald_warden'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.05, 2.75, 2.35);
    const hasArmoredProw = options.hasArmoredProw !== undefined ? Boolean(options.hasArmoredProw) : true;
    const armCocked = clamp(options.armCocked, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasArmoredProw, armCocked, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_blue: { team: '#2F6FD6', cloth: '#2352A8', brass: '#D4A24C', glow: '#00E5FF', crestBg: '#1D3E7A' },
        crimson_legion: { team: '#C93B4B', cloth: '#9E2A38', brass: '#D9A74A', glow: '#FF9E2C', crestBg: '#6B1C26' },
        emerald_warden: { team: '#3B8C5A', cloth: '#2B6943', brass: '#D4A24C', glow: '#7CFF6B', crestBg: '#1E4D31' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lenRatio = chassisLength / 2.35;
    const L = strictLayout({
        S,
        length: chassisLength * S,
        frameW: 1.26 * S,
        railX: 0.54 * S,
        railW: 0.16 * S,
        railH: 0.20 * S,
        deckY: 0.46 * S,
        deckTopY: 0.56 * S,
        rWheel: 0.42 * S,
        tireW: 0.22 * S,
        trackHalfW: 0.86 * S,
        frontAxleZ: 0.72 * lenRatio * S,
        rearAxleZ: -0.74 * lenRatio * S,
        aFrameX: 0.48 * S,
        aFrameTopY: 1.38 * S,
        crossbarZ: 0.32 * lenRatio * S,
        torsionY: 0.74 * S,
        torsionZ: 0.14 * lenRatio * S,
        rTorsion: 0.12 * S,
        armLen: 1.18 * S,
        rBoulder: 0.22 * S,
        winchY: 0.76 * S,
        winchZ: -0.84 * lenRatio * S,
        rWinch: 0.11 * S,
        hasArmoredProw
    });

    const matWood = makeMat('mat_catapult_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_catapult_darkwood', 'wood_natural', { color: '#6E4726', roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matTeam = makeMat('mat_catapult_team', 'primary_surface', { color: pal.team, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.35 });
    const matCloth = makeMat('mat_catapult_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_catapult_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_catapult_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matRope = makeMat('mat_catapult_rope', 'secondary_trim', { color: '#C8A878', roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matStone = makeMat('mat_catapult_stone', 'stone_mineral', { color: '#68707C', roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: '#8C5D34', roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_y' });
    const matWheelSpoke = makeMat('mat_wheel_spoke', 'wood_natural', { color: '#7A502C', roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matGlow = makeMat('mat_catapult_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_minion_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.team, accentColor: pal.brass, transparentBg: false
        });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SIEGE', w * 0.5, h * 0.82, w * 0.74);
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.12 });

    const decalBanner = makeCanvasDecal('decal_minion_banner', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.team, accentColor: pal.brass, transparentBg: true
        });
    }, { width: 256, height: 512, roughness: 0.80, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_catapult_team) matByName.mat_catapult_team.color.set(p.team);
        if (matByName.mat_catapult_cloth) matByName.mat_catapult_cloth.color.set(p.cloth);
        if (matByName.mat_catapult_brass) matByName.mat_catapult_brass.color.set(p.brass);
        if (matByName.mat_catapult_glow) {
            matByName.mat_catapult_glow.color.set(gx);
            setDayEmissive(matByName.mat_catapult_glow, gx, 0.35);
            setNightEmissive(matByName.mat_catapult_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.length, 0.024 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`chassis_rail_${tag}`, railGeo, matWood));
        rail.position.set(sgn * L.railX, L.deckY, 0);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.08 * S, L.railH * 0.92, 0.18 * S, 0.022 * S, 2, 2.4));
    const frontBeam = makeMesh('front_crossbeam', crossBeamGeo, matDarkWood);
    frontBeam.position.set(0, L.deckY, L.length * 0.5 - 0.09 * S);
    const rearBeam = makeMesh('rear_crossbeam', crossBeamGeo, matDarkWood);
    rearBeam.position.set(0, L.deckY, -L.length * 0.5 + 0.09 * S);
    chassisPivot.add(frontBeam, rearBeam);
    crossBeamGeo.dispose();

    const plankCount = 6;
    const plankSpanZ = L.length - 0.42 * S;
    const plankD = (plankSpanZ / plankCount) * 0.92;
    const plankGeo = makeRoundedBox(L.frameW - 0.18 * S, 0.065 * S, plankD, 0.012 * S, 2, 2.3);
    for (let i = 0; i < plankCount; i++) {
        const zP = -plankSpanZ * 0.5 + (i + 0.5) * (plankSpanZ / plankCount);
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood);
        plank.position.set(0, L.deckTopY - 0.028 * S, zP);
        plank.rotation.z = (rand() - 0.5) * 0.025;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.railH + 0.025 * S, 0.22 * S, 0.016 * S, 2, 2.5));
    const rivetGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.014 * S], [0.012 * S, 0.024 * S], [0, 0.026 * S]], 8);
    rivetGeo.rotateZ(-Math.PI * 0.5);
    for (const sgnX of [-1, 1]) {
        for (const sgnZ of [-1, 1]) {
            const tag = `${sgnZ > 0 ? 'f' : 'r'}${sgnX > 0 ? 'l' : 'r'}`;
            const brk = makeMesh(`corner_bracket_${tag}`, bracketGeo, matIron);
            brk.position.set(sgnX * (L.railX + 0.012 * S), L.deckY, sgnZ * (L.length * 0.5 - 0.11 * S));
            chassisPivot.add(brk);

            const riv = makeMesh(`corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(sgnX * (L.railX + 0.11 * S), L.deckY + 0.02 * S, sgnZ * (L.length * 0.5 - 0.11 * S));
            if (sgnX < 0) riv.rotation.y = Math.PI;
            chassisPivot.add(riv);
        }
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    const shieldFront = markNamedPart(makeMesh(
        'front_crest_shield',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.66, 0.34 * S, 0.08 * S, 0.022 * S, 2, 2.35)),
        matTeam
    ));
    shieldFront.position.set(0, L.deckY + 0.14 * S, L.length * 0.5 + 0.02 * S);
    chassisPivot.add(shieldFront);
    mountSurfaceDecal('front_crest_decal', shieldFront, decalCrest, [0.28 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    if (L.hasArmoredProw) {
        const prowMain = markNamedPart(makeMesh(
            'armored_prow_plate',
            makeRecessedPanel(L.frameW * 0.94, 0.42 * S, 0.16 * S, 0.048 * S, 0.055 * S, 0.016 * S),
            matIron
        ));
        prowMain.position.set(0, L.deckY + 0.24 * S, L.length * 0.5 + 0.09 * S);
        const browVisor = makeMesh(
            'minion_brow_visor',
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.98, 0.12 * S, 0.22 * S, 0.024 * S, 2, 2.35)),
            matTeam
        );
        browVisor.position.set(0, L.deckY + 0.46 * S, L.length * 0.5 + 0.13 * S);
        browVisor.rotation.x = 0.14;
        chassisPivot.add(prowMain, browVisor);

        const eyeGeo = makeRoundedBox(0.14 * S, 0.085 * S, 0.04 * S, 0.018 * S, 2, 2.6);
        for (const sgn of [-1, 1]) {
            const eye = makeMesh(`minion_peep_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
            eye.position.set(sgn * 0.22 * S, L.deckY + 0.28 * S, L.length * 0.5 + 0.155 * S);
            eye.rotation.z = sgn * -0.14;
            chassisPivot.add(eye);
        }
        eyeGeo.dispose();

        const tuskGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.048 * S, 0.09 * S], [0.026 * S, 0.20 * S], [0.008 * S, 0.27 * S], [0, 0.285 * S]
        ], 10);
        tuskGeo.rotateX(Math.PI * 0.5);
        for (const [idx, xOff] of [-0.36 * S, 0, 0.36 * S].entries()) {
            const tusk = makeMesh(`prow_tusk_${idx + 1}`, tuskGeo, matBrass);
            tusk.position.set(xOff, L.deckY + 0.06 * S, L.length * 0.5 + 0.14 * S);
            tusk.rotation.x = -0.22;
            chassisPivot.add(tusk);
        }
        tuskGeo.dispose();

        const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.28 * S, L.length * 0.42, 0.016 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const skirt = makeMesh(`side_armor_skirt_${sgn > 0 ? 'l' : 'r'}`, skirtGeo, matTeam);
            skirt.position.set(sgn * (L.railX + 0.095 * S), L.deckY + 0.08 * S, 0.0);
            chassisPivot.add(skirt);
        }
        skirtGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `aframe_front_${tag}`,
            [sgn * L.railX, L.deckY + 0.04 * S, L.crossbarZ + 0.34 * S],
            [sgn * L.aFrameX, L.aFrameTopY, L.crossbarZ],
            [0.085 * S, 0.072 * S], matWood, { embed: 0.03 * S, radialSeg: 8, parent: chassisPivot }
        );
        makeStrutBetween(
            `aframe_rear_${tag}`,
            [sgn * L.railX, L.deckY + 0.04 * S, L.crossbarZ - 0.56 * S],
            [sgn * L.aFrameX, L.aFrameTopY, L.crossbarZ],
            [0.085 * S, 0.072 * S], matWood, { embed: 0.03 * S, radialSeg: 8, parent: chassisPivot }
        );
        const cheek = makeMesh(
            `aframe_cheek_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.24 * S, 0.022 * S, 2, 2.4)),
            matIron
        );
        cheek.position.set(sgn * L.aFrameX, L.aFrameTopY - 0.02 * S, L.crossbarZ);
        chassisPivot.add(cheek);

        const torsionPost = makeMesh(
            `torsion_stanchion_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.36 * S, 0.22 * S, 0.022 * S, 2, 2.4)),
            matDarkWood
        );
        torsionPost.position.set(sgn * L.railX, L.deckTopY + 0.14 * S, L.torsionZ);
        chassisPivot.add(torsionPost);
    }

    const crossbar = markNamedPart(makeMesh(
        'aframe_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.aFrameX * 2 + 0.22 * S, 0.16 * S, 0.16 * S, 0.024 * S, 2, 2.4)),
        matDarkWood
    ));
    crossbar.position.set(0, L.aFrameTopY, L.crossbarZ);
    const bumperPad = makeMesh(
        'crossbar_bumper_pad',
        makeRoundedBox(0.32 * S, 0.19 * S, 0.12 * S, 0.032 * S, 2, 2.3),
        matRope
    );
    bumperPad.position.set(0, L.aFrameTopY, L.crossbarZ - 0.05 * S);
    chassisPivot.add(crossbar, bumperPad);

    const skeinGeo = makeLatheProfile([
        [0, -0.52 * S], [L.rTorsion * 0.92, -0.52 * S], [L.rTorsion, -0.44 * S],
        [L.rTorsion * 0.96, -0.20 * S], [L.rTorsion * 1.04, 0],
        [L.rTorsion * 0.96, 0.20 * S], [L.rTorsion, 0.44 * S],
        [L.rTorsion * 0.92, 0.52 * S], [0, 0.52 * S]
    ], 14);
    skeinGeo.rotateZ(Math.PI * 0.5);
    const skeinMesh = markNamedPart(makeMesh('torsion_rope_skein', skeinGeo, matRope));
    skeinMesh.position.set(0, L.torsionY, L.torsionZ);
    chassisPivot.add(skeinMesh);
    skeinGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.055 * S], [0.068 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    capGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tCap = makeMesh(`torsion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        tCap.position.set(sgn * (L.railX + 0.06 * S), L.torsionY, L.torsionZ);
        if (sgn < 0) tCap.rotation.y = Math.PI;
        chassisPivot.add(tCap);
    }
    capGeo.dispose();

    const armPivot = markNamedPart(mountPivotAtLocal('catapult_arm_pivot', chassisPivot, [0, L.torsionY, L.torsionZ], {
        role: 'catapult_arm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-70, 20] }
    }));
    const armAngleX = -(0.16 + armCocked * 0.96);
    const armOffset = makeOffsetGroup(armPivot, 'catapult_arm_offset', { rot: [armAngleX, 0, 0] });

    const armBeam = markNamedPart(makeMesh(
        'throwing_arm_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.armLen + 0.14 * S, 0.13 * S, 0.022 * S, 2, 2.4, 0.78)),
        matWood
    ));
    armBeam.position.set(0, L.armLen * 0.48, 0);
    armOffset.add(armBeam);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.065 * S, 0.15 * S, 0.012 * S, 2, 2.5));
    for (const [idx, yFrac] of [0.28, 0.68].entries()) {
        const strap = makeMesh(`arm_iron_strap_${idx + 1}`, strapGeo, matIron);
        strap.position.set(0, L.armLen * yFrac, 0);
        armOffset.add(strap);
    }
    strapGeo.dispose();

    const spoonGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0.01 * S], [0.30 * S, 0.08 * S], [0.32 * S, 0.20 * S],
        [0.27 * S, 0.21 * S], [0.24 * S, 0.10 * S], [0.12 * S, 0.045 * S], [0, 0.04 * S]
    ], 16);
    const spoon = markNamedPart(makeMesh('catapult_spoon_cup', spoonGeo, matIron));
    spoon.position.set(0, L.armLen - 0.02 * S, -0.04 * S);
    spoon.rotation.x = -0.18;
    armOffset.add(spoon);
    spoonGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, seed: 42
    })));
    const boulder = markNamedPart(makeMesh('payload_siege_boulder', boulderGeo, matStone));
    boulder.position.set(0, L.armLen + 0.14 * S, -0.07 * S);
    armOffset.add(boulder);
    boulderGeo.dispose();

    const runeCoreGeo = makeRoundedBox(0.12 * S, 0.06 * S, 0.12 * S, 0.018 * S, 1, 2.4);
    for (const [idx, ang] of [0.4, 2.2, 4.1].entries()) {
        const vein = makeMesh(`boulder_rune_vein_${idx + 1}`, runeCoreGeo, matGlow, false);
        vein.position.set(
            Math.cos(ang) * L.rBoulder * 0.72,
            L.armLen + 0.14 * S + (idx - 1) * 0.05 * S,
            -0.07 * S + Math.sin(ang) * L.rBoulder * 0.72
        );
        vein.rotation.set(ang * 0.5, ang, 0.3);
        armOffset.add(vein);
    }
    runeCoreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const wPost = makeMesh(
            `winch_stanchion_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.18 * S, 0.018 * S, 2, 2.4)),
            matDarkWood
        );
        wPost.position.set(sgn * 0.40 * S, L.deckTopY + 0.14 * S, L.winchZ);
        chassisPivot.add(wPost);
    }

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', chassisPivot, [0, L.winchY, L.winchZ], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const winchOffset = makeOffsetGroup(winchPivot, 'winch_offset', { rot: [armCocked * 2.4, 0, 0] });

    const drumGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rWinch, -0.34 * S], [L.rWinch * 1.06, -0.16 * S],
        [L.rWinch * 0.98, 0], [L.rWinch * 1.06, 0.16 * S], [L.rWinch, 0.34 * S], [0, 0.34 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchOffset.add(markNamedPart(makeMesh('winch_rope_drum', drumGeo, matRope)));
    drumGeo.dispose();

    const cogGeo = makeBeveledExtrude(makeCogPoints(12, 0.16 * S, 0.125 * S, 0.45), 0.045 * S, 0.008 * S, { axis: 'x' });
    const ratchetCog = markNamedPart(makeMesh('winch_ratchet_cog', cogGeo, matIron));
    ratchetCog.position.set(0.32 * S, 0, 0);
    winchOffset.add(ratchetCog);
    cogGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `winch_crank_arm_${tag}`,
            [sgn * 0.42 * S, 0, 0],
            [sgn * 0.48 * S, sgn * 0.19 * S, 0],
            0.026 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: winchOffset }
        );
        const grip = makeMesh(
            `winch_crank_grip_${tag}`,
            makeRoundedBox(0.14 * S, 0.052 * S, 0.052 * S, 0.016 * S, 2, 2.4),
            matWood
        );
        grip.position.set(sgn * 0.54 * S, sgn * 0.19 * S, 0);
        winchOffset.add(grip);
    }

    const bannerPole = markNamedPart(makeMesh(
        'hero_banner_pole',
        makeTaperedTube([
            [0.48 * S, L.deckTopY - 0.04 * S, -0.44 * lenRatio * S],
            [0.52 * S, L.deckTopY + 0.72 * S, -0.50 * lenRatio * S],
            [0.54 * S, L.deckTopY + 1.48 * S, -0.54 * lenRatio * S]
        ], [0.036 * S, 0.030 * S, 0.022 * S], 10, 8),
        matDarkWood
    ));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0.02 * S], [0.046 * S, 0.08 * S], [0.018 * S, 0.16 * S], [0, 0.20 * S]
    ], 8);
    const finial = makeMesh('banner_spear_finial', finialGeo, matBrass);
    finial.position.set(0.54 * S, L.deckTopY + 1.46 * S, -0.54 * lenRatio * S);
    finialGeo.dispose();

    const bannerCross = makeMesh(
        'banner_crossbar',
        makeRoundedBox(0.05 * S, 0.045 * S, 0.44 * S, 0.012 * S, 1, 2.4),
        matBrass
    );
    bannerCross.position.set(0.54 * S, L.deckTopY + 1.34 * S, -0.72 * lenRatio * S);

    const pennantGeo = makeSubdividedSheet(0.38 * S, 0.72 * S, 0.018 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
        curveZ: 0.05 * S, pleatAmp: 0.016 * S, pleatCount: 2, centered: false
    });
    const pennant = markNamedPart(makeMesh('hero_banner_pennant', pennantGeo, matCloth));
    pennant.position.set(0.54 * S, L.deckTopY + 1.34 * S, -0.72 * lenRatio * S);
    pennant.rotation.y = Math.PI * 0.5;
    chassisPivot.add(bannerPole, finial, bannerCross, pennant);
    mountSurfaceDecal('banner_crest_decal', pennant, decalBanner, [0.24 * S, 0.44 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });
    pennantGeo.dispose();

    const ammoCrate = markNamedPart(makeMesh(
        'spare_ammo_crate',
        makeRecessedPanel(0.36 * S, 0.24 * S, 0.40 * S, 0.036 * S, 0.14 * S, 0.012 * S, { upAxis: '+y' }),
        matDarkWood
    ));
    ammoCrate.position.set(-0.34 * S, L.deckTopY + 0.11 * S, -0.42 * lenRatio * S);
    chassisPivot.add(ammoCrate);

    const miniStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, seed: 77 })));
    for (const [idx, dz] of [-0.07 * S, 0.08 * S].entries()) {
        const spare = makeMesh(`spare_boulder_${idx + 1}`, miniStoneGeo, matStone);
        spare.position.set(-0.34 * S + (idx === 0 ? -0.04 * S : 0.04 * S), L.deckTopY + 0.21 * S, -0.42 * lenRatio * S + dz);
        chassisPivot.add(spare);
    }
    miniStoneGeo.dispose();

    const lanternHook = makeMesh(
        'rear_lantern_hook',
        makeTaperedTube([
            [-0.46 * S, L.deckTopY + 0.14 * S, -L.length * 0.5 + 0.10 * S],
            [-0.50 * S, L.deckTopY + 0.36 * S, -L.length * 0.5 - 0.08 * S],
            [-0.50 * S, L.deckTopY + 0.32 * S, -L.length * 0.5 - 0.18 * S]
        ], 0.018 * S, 8, 6),
        matIron
    );
    const lanternCap = makeMesh(
        'rear_lantern_cage',
        makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.022 * S, 2, 2.3),
        matBrass
    );
    lanternCap.position.set(-0.50 * S, L.deckTopY + 0.20 * S, -L.length * 0.5 - 0.18 * S);
    const lanternCore = makeMesh(
        'rear_lantern_ember',
        makeRoundedBox(0.095 * S, 0.11 * S, 0.095 * S, 0.020 * S, 1, 2.5),
        matGlow, false
    );
    lanternCore.position.set(-0.50 * S, L.deckTopY + 0.19 * S, -L.length * 0.5 - 0.18 * S);

    const rearStep = makeMesh(
        'rear_operator_step',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.065 * S, 0.22 * S, 0.014 * S, 2, 2.4)),
        matWood
    );
    rearStep.position.set(0, L.deckY - 0.05 * S, -L.length * 0.5 - 0.08 * S);
    chassisPivot.add(lanternHook, lanternCap, lanternCore, rearStep);

    const tireGeo = makeLatheProfile([
        [0, -L.tireW * 0.5], [L.rWheel - 0.05 * S, -L.tireW * 0.5], [L.rWheel, -L.tireW * 0.44],
        [L.rWheel, L.tireW * 0.44], [L.rWheel - 0.05 * S, L.tireW * 0.5], [0, L.tireW * 0.5]
    ], 18);
    tireGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [0, -L.tireW * 0.44], [L.rWheel - 0.045 * S, -L.tireW * 0.44],
        [L.rWheel - 0.045 * S, L.tireW * 0.44], [0, L.tireW * 0.44]
    ], 16);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.62], [0.13 * S, -L.tireW * 0.62], [0.145 * S, -L.tireW * 0.30],
        [0.145 * S, L.tireW * 0.30], [0.13 * S, L.tireW * 0.62], [0, L.tireW * 0.62]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, (L.rWheel - 0.04 * S) * 1.92, 0.072 * S, 0.012 * S, 1, 2.4));
    const hubSpikeGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.036 * S, 0.09 * S], [0, 0.16 * S]
    ], 8);
    hubSpikeGeo.rotateZ(-Math.PI * 0.5);

    const axleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.22 * S, 0.018 * S, 2, 2.4));

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `axle_shaft_${axleTag}`,
            [-L.trackHalfW, L.rWheel, zPos],
            [L.trackHalfW, L.rWheel, zPos],
            0.055 * S, matDarkWood, { embed: 0.02 * S, radialSeg: 10, parent: chassisPivot }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mount = makeMesh(`axle_mount_${axleTag}${side}`, axleMountGeo, matIron);
            mount.position.set(sgn * L.railX, L.rWheel + 0.02 * S, zPos);
            chassisPivot.add(mount);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });

            wPivot.add(
                makeMesh(`wheel_tire_${axleTag}${side}`, tireGeo, matWheelIron),
                makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood),
                makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelIron)
            );
            for (let k = 0; k < 3; k++) {
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${k + 1}`, spokeGeo, matWheelSpoke);
                sp.rotation.x = (k * Math.PI) / 3;
                wPivot.add(sp);
            }
            if (L.hasArmoredProw) {
                const spike = makeMesh(`wheel_spike_${axleTag}${side}`, hubSpikeGeo, matBrass);
                spike.position.set(sgn * (L.tireW * 0.58), 0, 0);
                if (sgn < 0) spike.rotation.y = Math.PI;
                wPivot.add(spike);
            }
        }
    }
    tireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();
    hubSpikeGeo.dispose();
    axleMountGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.deckTopY + 0.02 * S, -0.56 * lenRatio * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', armOffset, [0, L.armLen + 0.14 * S, -0.07 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });

    addAutoCollider(chassisPivot, { name: 'col_catapult_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(armOffset, { name: 'col_catapult_arm', type: 'box', parentNode: armOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}