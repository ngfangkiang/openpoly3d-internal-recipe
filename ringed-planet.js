// Asset: ringed_planet | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Ringed Planet Orrery Showcase with banded oblate globe, multi-band icy rings, orbiting moons & optional museum pedestal.

export const meta = {
    id: 'ringed_planet',
    name: 'Ringed Planet Orrery Showcase',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'science_orrery'],
    sceneTags: ['astronomy', 'planet', 'saturn', 'rings', 'science', 'edu', 'orrery', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saturn_ochre', options: ['saturn_ochre', 'ice_giant_azure', 'exoplanet_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringTiltDeg: { type: 'number', group: 'proportion', default: 24, min: 10, max: 36, step: 2 },
        moonCount: { type: 'integer', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Saturn Orrery Hero', values: { colorway: 'saturn_ochre', accentColor: '', ringTiltDeg: 24, moonCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Ice Giant', values: { colorway: 'ice_giant_azure', accentColor: '', ringTiltDeg: 14, moonCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Solar Orrery', values: { colorway: 'saturn_ochre', accentColor: '#FF9E2C', ringTiltDeg: 32, moonCount: 3, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Aurora Orrery', values: { colorway: 'ice_giant_azure', accentColor: '#00E5FF', ringTiltDeg: 26, moonCount: 2, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Exoplanet', values: { colorway: 'exoplanet_crimson', accentColor: '#FF3B6B', ringTiltDeg: 36, moonCount: 3, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['solar_system_orrery', 'brass_armillary_sphere', 'observatory_telescope', 'lunar_phase_globe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saturn_ochre', 'ice_giant_azure', 'exoplanet_crimson'], 'saturn_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringTiltDeg = clamp(options.ringTiltDeg, 10, 36, 24);
    const moonCount = clampInt(options.moonCount, 0, 3, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ringTiltDeg, moonCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saturn_ochre: {
            base: '#E2C285', bandLight: '#FFF6E5', bandWarm: '#C68B4B', storm: '#B85D3B',
            ringMain: '#E8D6B3', ringTrim: '#B59B72', ringGlass: '#AEE3F8',
            metal: '#D4A24C', plinth: '#262B35', moon: '#B8C0CC', glow: '#FF9E2C', title: 'SATURN VI'
        },
        ice_giant_azure: {
            base: '#4A90D9', bandLight: '#BFE4FA', bandWarm: '#2F6FD6', storm: '#1C4B8C',
            ringMain: '#C7E6FA', ringTrim: '#6E9DC4', ringGlass: '#8FD3F4',
            metal: '#B8C4D0', plinth: '#1E2530', moon: '#CBD5E1', glow: '#00E5FF', title: 'NEPTUNE VIII'
        },
        exoplanet_crimson: {
            base: '#C94A58', bandLight: '#F4C6A8', bandWarm: '#8C2D3D', storm: '#5E1A2A',
            ringMain: '#E5B499', ringTrim: '#9E6252', ringGlass: '#F29CB8',
            metal: '#D4A24C', plinth: '#2A2226', moon: '#A89F9E', glow: '#FF3B6B', title: 'KEPLER-186F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saturn_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const tiltRad = (ringTiltDeg * Math.PI) / 180;
    const rPlanetBase = 0.25 * S;
    const L = strictLayout({
        S,
        tiltRad,
        rPlanet: rPlanetBase,
        rPole: rPlanetBase * 0.91,
        plinthW: 0.62 * S,
        plinthH: 0.13 * S,
        plinthD: 0.52 * S,
        deckH: 0.042 * S,
        stemH: 0.24 * S,
        planetY: hasPedestal ? (0.13 + 0.042 + 0.24 + 0.34) * S : 0,
        rMeridian: rPlanetBase * 1.20,
        rRingCInner: rPlanetBase * 1.32,
        rRingCOuter: rPlanetBase * 1.54,
        rRingBInner: rPlanetBase * 1.58,
        rRingBOuter: rPlanetBase * 2.02,
        rCassini: rPlanetBase * 2.08,
        rRingAInner: rPlanetBase * 2.14,
        rRingAOuter: rPlanetBase * 2.40,
        hasPedestal,
        moonCount
    });

    const matPlanetBase = makeMat('mat_planet_base', 'primary_surface', {
        color: pal.base, roughness: 0.44, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matBandLight = makeMat('mat_planet_band_light', 'cloth_accent', {
        color: pal.bandLight, roughness: 0.54, metalness: 0.02
    });
    const matBandWarm = makeMat('mat_planet_band_warm', 'organic_skin', {
        color: pal.bandWarm, roughness: 0.48, metalness: 0.03
    });
    const matStorm = makeMat('mat_planet_storm', 'secondary_trim', {
        color: pal.storm, roughness: 0.42, metalness: 0.04
    });
    const matRingMain = makeMat('mat_ring_primary', 'primary_surface', {
        color: pal.ringMain, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.50
    });
    const matRingTrim = makeMat('mat_ring_trim', 'secondary_trim', {
        color: pal.ringTrim, roughness: 0.58, metalness: 0.04
    });
    const matRingGlass = makeMat('mat_ring_glass', 'glass_clear', {
        color: pal.ringGlass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.56, depthWrite: false
    });
    const matMetal = makeMat('mat_orrery_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_plinth_base', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matMoon = makeMat('mat_moon_rock', 'stone_mineral', {
        color: pal.moon, roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matGlow = makeMat('mat_planet_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saturn_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_planet_base) matByName.mat_planet_base.color.set(p.base);
        if (matByName.mat_planet_band_light) matByName.mat_planet_band_light.color.set(p.bandLight);
        if (matByName.mat_planet_band_warm) matByName.mat_planet_band_warm.color.set(p.bandWarm);
        if (matByName.mat_planet_storm) matByName.mat_planet_storm.color.set(p.storm);
        if (matByName.mat_ring_primary) matByName.mat_ring_primary.color.set(p.ringMain);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.ringTrim);
        if (matByName.mat_ring_glass) matByName.mat_ring_glass.color.set(p.ringGlass);
        if (matByName.mat_orrery_brass) matByName.mat_orrery_brass.color.set(p.metal);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_moon_rock) matByName.mat_moon_rock.color.set(p.moon);
        if (matByName.mat_planet_glow) {
            matByName.mat_planet_glow.color.set(g);
            setDayEmissive(matByName.mat_planet_glow, g, 0.32);
            setNightEmissive(matByName.mat_planet_glow, g, 1.45);
        }
    });

    const buildOblateProfile = (rEq, rPo, segs) => {
        const pts = [[0, -rPo]];
        for (let i = 1; i < segs; i++) {
            const phi = -Math.PI * 0.5 + (i / segs) * Math.PI;
            pts.push([Math.cos(phi) * rEq, Math.sin(phi) * rPo]);
        }
        pts.push([0, rPo]);
        return pts;
    };

    const buildBandProfile = (latStartDeg, latEndDeg, rEq, rPo, protrude, embed) => {
        const a0 = (latStartDeg * Math.PI) / 180;
        const a1 = (latEndDeg * Math.PI) / 180;
        const aMid0 = a0 + (a1 - a0) * 0.22;
        const aMid1 = a1 - (a1 - a0) * 0.22;
        const pt = (ang, dr) => [Math.cos(ang) * (rEq + dr), Math.sin(ang) * (rPo + dr * 0.91)];
        return [
            pt(a0, -embed),
            pt(a0, protrude * 0.45),
            pt(aMid0, protrude),
            pt(aMid1, protrude),
            pt(a1, protrude * 0.45),
            pt(a1, -embed),
            pt(a0, -embed)
        ];
    };

    const buildAnnulusProfile = (rIn, rOut, halfThick, bevel) => [
        [rIn, 0],
        [rIn + bevel, -halfThick],
        [rOut - bevel, -halfThick],
        [rOut, 0],
        [rOut - bevel, halfThick],
        [rIn + bevel, halfThick],
        [rIn, 0]
    ];

    const buildHexPoints = (radius) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    if (L.hasPedestal) {
        const plinthBase = markNamedPart(makeMesh(
            'orrery_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthBase.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        animGroup.add(plinthBase);

        const footGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`orrery_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthDeck = markNamedPart(makeMesh(
            'orrery_plinth_deck',
            makeRoundedBox(L.plinthW * 0.84, L.deckH, L.plinthD * 0.82, 0.018 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        plinthDeck.position.set(0, L.plinthH + 0.018 * S + L.deckH * 0.5 - 0.012 * S, 0);
        animGroup.add(plinthDeck);

        const plaqueHousing = markNamedPart(makeMesh(
            'orrery_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.5),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_orrery_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#101620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(pal.title, 34, h * 0.36, w - 130);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px monospace';
            ctx2d.fillText(`TILT ${Math.round(ringTiltDeg)} DEG · MOONS ${moonCount}`, 34, h * 0.72, w - 130);
            ctx2d.beginPath();
            ctx2d.arc(w - 64, h * 0.5, 24, 0, Math.PI * 2);
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 5;
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.ellipse(w - 64, h * 0.5, 42, 11, -0.35, 0, Math.PI * 2);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.stroke();
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('orrery_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearVent = makeMesh(
            'orrery_plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.56, 0.036 * S, 0.018 * S, 0.020 * S, 0.005 * S),
            matMetal
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.5 + 0.018 * S, -L.plinthD * 0.5 + 0.012 * S);
        animGroup.add(rearVent);

        const knobGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]], 12);
        for (const sx of [-1, 1]) {
            const sideKnob = makeMesh(`orrery_side_dial_${sx > 0 ? 'l' : 'r'}`, knobGeo, matMetal);
            sideKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            sideKnob.position.set(sx * (L.plinthW * 0.5 - 0.008 * S), L.plinthH * 0.5 + 0.018 * S, 0);
            animGroup.add(sideKnob);
        }
        knobGeo.dispose();

        const deckTopY = L.plinthH + 0.018 * S + L.deckH - 0.012 * S;
        const stemBotY = deckTopY - 0.014 * S;
        const stemTopY = L.planetY - L.rMeridian + 0.018 * S;
        const stemLen = Math.max(0.12 * S, stemTopY - stemBotY);
        const stemProfile = [
            [0, 0],
            [0.095 * S, 0],
            [0.088 * S, stemLen * 0.14],
            [0.052 * S, stemLen * 0.28],
            [0.038 * S, stemLen * 0.55],
            [0.058 * S, stemLen * 0.78],
            [0.044 * S, stemLen * 0.90],
            [0.068 * S, stemLen],
            [0, stemLen]
        ];
        const stemMesh = markNamedPart(makeMesh('orrery_pedestal_stem', makeLatheProfile(stemProfile, 20), matMetal));
        stemMesh.position.set(0, stemBotY, 0);
        animGroup.add(stemMesh);

        const cradleHub = makeMesh('orrery_cradle_hub', makeRoundedBox(0.11 * S, 0.044 * S, 0.085 * S, 0.014 * S, 2, 2.5), matPlinth);
        cradleHub.position.set(0, stemTopY - 0.012 * S, 0);
        animGroup.add(cradleHub);

        const meridianOffset = makeOffsetGroup(animGroup, 'orrery_meridian_offset', {
            rot: [0.12, 0, L.tiltRad],
            pos: [0, L.planetY, 0]
        });
        const arcPts = [];
        const arcSteps = 16;
        for (let i = 0; i <= arcSteps; i++) {
            const ang = -Math.PI * 0.5 + (i / arcSteps) * Math.PI;
            arcPts.push([0, Math.sin(ang) * L.rMeridian, -Math.cos(ang) * L.rMeridian]);
        }
        const meridianArc = markNamedPart(makeMesh(
            'orrery_meridian_arc',
            makeTaperedTube(arcPts, 0.016 * S, 20, 10, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }),
            matMetal
        ));
        meridianOffset.add(meridianArc);

        const pinLen = L.rMeridian - L.rPole + 0.030 * S;
        const pinGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, pinLen], [0, pinLen]], 10);
        const southPin = makeMesh('orrery_axis_pin_s', pinGeo, matMetal);
        southPin.position.set(0, -L.rMeridian - 0.006 * S, 0);
        const northPin = makeMesh('orrery_axis_pin_n', pinGeo, matMetal);
        northPin.position.set(0, L.rPole - 0.022 * S, 0);
        meridianOffset.add(southPin, northPin);
        pinGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.008 * S], [0.018 * S, 0.028 * S], [0.006 * S, 0.048 * S], [0, 0.052 * S]
        ], 12);
        const northFinial = makeMesh('orrery_meridian_finial', finialGeo, matMetal);
        northFinial.position.set(0, L.rMeridian - 0.006 * S, 0);
        meridianOffset.add(northFinial);
        finialGeo.dispose();

        const vernierGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (let v = 0; v < 3; v++) {
            const vAng = (-0.55 + v * 0.55);
            const stud = makeMesh(`orrery_meridian_stud_${v + 1}`, vernierGeo, matGlow, false);
            stud.position.set(0, Math.sin(vAng) * (L.rMeridian + 0.010 * S), -Math.cos(vAng) * (L.rMeridian + 0.010 * S));
            meridianOffset.add(stud);
        }
        vernierGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.planetY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: L.hasPedestal ? 0 : 0.018 * S, bobHz: 0.65 }
    }));

    const planetTiltOffset = makeOffsetGroup(corePivot, 'planet_tilt_offset', {
        rot: [0.12, 0, L.tiltRad]
    });

    const globeMesh = markNamedPart(makeMesh(
        'planet_globe_core',
        makeLatheProfile(buildOblateProfile(L.rPlanet, L.rPole, 20), 28),
        matPlanetBase
    ));
    if (!L.hasPedestal) globeMesh.userData.allowFloat = true;
    planetTiltOffset.add(globeMesh);

    const bandConfigs = [
        { name: 'planet_band_eq', a0: -9, a1: 9, mat: matBandLight, dr: 0.009 * S },
        { name: 'planet_band_n1', a0: 17, a1: 31, mat: matBandWarm, dr: 0.008 * S },
        { name: 'planet_band_s1', a0: -32, a1: -18, mat: matBandWarm, dr: 0.008 * S },
        { name: 'planet_band_n2', a0: 42, a1: 56, mat: matBandLight, dr: 0.007 * S },
        { name: 'planet_band_s2', a0: -56, a1: -42, mat: matBandLight, dr: 0.007 * S }
    ];
    for (const bc of bandConfigs) {
        const bandMesh = makeMesh(
            bc.name,
            makeLatheProfile(buildBandProfile(bc.a0, bc.a1, L.rPlanet, L.rPole, bc.dr, 0.010 * S), 26),
            bc.mat
        );
        if (!L.hasPedestal) bandMesh.userData.allowFloat = true;
        planetTiltOffset.add(bandMesh);
    }

    const stormLat = (-24 * Math.PI) / 180;
    const stormAz = 0.52;
    const stormPos = [
        Math.sin(stormAz) * Math.cos(stormLat) * (L.rPlanet - 0.008 * S),
        Math.sin(stormLat) * (L.rPole - 0.008 * S),
        Math.cos(stormAz) * Math.cos(stormLat) * (L.rPlanet - 0.008 * S)
    ];
    const stormRim = markNamedPart(makeMesh(
        'planet_storm_rim',
        makeSmoothBlob(0.048 * S, { wSeg: 14, hSeg: 10, amp: 0.04, scaleX: 1.45, scaleY: 0.92, scaleZ: 0.42, seed: 11 }),
        matStorm
    ));
    stormRim.position.set(stormPos[0], stormPos[1], stormPos[2]);
    stormRim.lookAt(stormPos[0] * 2, stormPos[1] * 2, stormPos[2] * 2);
    if (!L.hasPedestal) stormRim.userData.allowFloat = true;
    planetTiltOffset.add(stormRim);

    const stormEye = makeMesh(
        'planet_storm_eye',
        makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.45, seed: 19 }),
        matBandLight
    );
    stormEye.position.set(stormPos[0] * 1.055, stormPos[1] * 1.055, stormPos[2] * 1.055);
    stormEye.lookAt(stormPos[0] * 2, stormPos[1] * 2, stormPos[2] * 2);
    if (!L.hasPedestal) stormEye.userData.allowFloat = true;
    planetTiltOffset.add(stormEye);

    const hexPts = buildHexPoints(0.068 * S);
    const hexGeo = makeBeveledExtrude(hexPts, 0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.012 * S });
    const northAurora = makeMesh('planet_aurora_n', hexGeo, matGlow, false);
    northAurora.position.set(0, L.rPole - 0.012 * S, 0);
    const southAurora = makeMesh('planet_aurora_s', hexGeo, matGlow, false);
    southAurora.position.set(0, -L.rPole + 0.012 * S, 0);
    if (!L.hasPedestal) {
        northAurora.userData.allowFloat = true;
        southAurora.userData.allowFloat = true;
    }
    planetTiltOffset.add(northAurora, southAurora);
    hexGeo.dispose();

    if (!L.hasPedestal) {
        const capGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.026 * S], [0, 0.034 * S]], 10);
        const capN = makeMesh('planet_pole_beacon_n', capGeo, matMetal);
        capN.position.set(0, L.rPole - 0.008 * S, 0);
        capN.userData.allowFloat = true;
        const capS = makeMesh('planet_pole_beacon_s', capGeo, matMetal);
        capS.rotation.x = Math.PI;
        capS.position.set(0, -L.rPole + 0.008 * S, 0);
        capS.userData.allowFloat = true;
        planetTiltOffset.add(capN, capS);
        capGeo.dispose();
    }

    const wispAngles = [
        { az: -1.15, lat: 0.18, s: 1.0 },
        { az: 2.35, lat: -0.14, s: 1.15 },
        { az: -2.45, lat: 0.36, s: 0.90 }
    ];
    for (let i = 0; i < wispAngles.length; i++) {
        const wa = wispAngles[i];
        const wisp = makeMesh(
            `planet_cloud_wisp_${i + 1}`,
            makeSmoothBlob(0.032 * S * wa.s, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.8, scaleY: 0.52, scaleZ: 0.42, seed: 30 + i * 7 }),
            matBandLight
        );
        const wx = Math.sin(wa.az) * Math.cos(wa.lat) * (L.rPlanet - 0.004 * S);
        const wy = Math.sin(wa.lat) * (L.rPole - 0.004 * S);
        const wz = Math.cos(wa.az) * Math.cos(wa.lat) * (L.rPlanet - 0.004 * S);
        wisp.position.set(wx, wy, wz);
        wisp.lookAt(wx * 2, wy * 2, wz * 2);
        if (!L.hasPedestal) wisp.userData.allowFloat = true;
        planetTiltOffset.add(wisp);
    }

    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.planetY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.12, 0, L.tiltRad] });

    const ringC = makeMesh(
        'planet_ring_c_inner',
        makeLatheProfile(buildAnnulusProfile(L.rRingCInner, L.rRingCOuter, 0.007 * S, 0.006 * S), 32),
        matRingGlass,
        false
    );
    ringC.userData.allowFloat = true;

    const ringB = markNamedPart(makeMesh(
        'planet_ring_b_main',
        makeLatheProfile(buildAnnulusProfile(L.rRingBInner, L.rRingBOuter, 0.012 * S, 0.008 * S), 36),
        matRingMain
    ));
    ringB.userData.allowFloat = true;

    const cassiniGeo = new THREE.TorusGeometry(L.rCassini, 0.0065 * S, 8, 36);
    const cassiniRing = makeMesh('planet_ring_cassini_glow', cassiniGeo, matGlow, false);
    cassiniRing.rotation.x = Math.PI * 0.5;
    cassiniRing.userData.allowFloat = true;
    cassiniGeo.dispose();

    const ringA = markNamedPart(makeMesh(
        'planet_ring_a_outer',
        makeLatheProfile(buildAnnulusProfile(L.rRingAInner, L.rRingAOuter, 0.009 * S, 0.007 * S), 36),
        matRingTrim
    ));
    ringA.userData.allowFloat = true;
    ring1Offset.add(ringC, ringB, cassiniRing, ringA);

    const shardBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.018 * S, 0)));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.35;
        const rOrbit = i % 2 === 0 ? (L.rRingBInner + L.rRingBOuter) * 0.5 : (L.rRingAInner + L.rRingAOuter) * 0.5;
        const shard = makeMesh(`planet_ring_ice_chunk_${i + 1}`, shardBaseGeo, i % 2 === 0 ? matRingMain : matMoon);
        const sVal = 0.78 + (i % 3) * 0.22;
        shard.scale.set(sVal * 1.2, sVal * 0.75, sVal);
        shard.position.set(Math.cos(ang) * rOrbit, (i % 2 === 0 ? 0.006 : -0.005) * S, Math.sin(ang) * rOrbit);
        shard.rotation.set(rand() * 1.2, ang, rand() * 1.2);
        shard.userData.allowFloat = true;
        ring1Offset.add(shard);
    }
    shardBaseGeo.dispose();

    if (L.moonCount > 0) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.planetY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [0.12, 0, L.tiltRad] });

        const moonSpecs = [
            { name: 'titan', rOrbit: L.rPlanet * 2.66, rMoon: 0.056 * S, ang: 0.58, yOff: 0.032 * S, mat: matBandWarm },
            { name: 'enceladus', rOrbit: L.rPlanet * 2.86, rMoon: 0.040 * S, ang: 2.75, yOff: -0.026 * S, mat: matMoon },
            { name: 'rhea', rOrbit: L.rPlanet * 3.04, rMoon: 0.034 * S, ang: -1.35, yOff: 0.044 * S, mat: matRingMain }
        ];
        const craterGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 6, 12);

        for (let m = 0; m < L.moonCount; m++) {
            const ms = moonSpecs[m];
            const trackGeo = new THREE.TorusGeometry(ms.rOrbit, 0.0045 * S, 6, 40);
            const trackMesh = makeMesh(`planet_moon_track_${m + 1}`, trackGeo, matMetal, false);
            trackMesh.rotation.x = Math.PI * 0.5;
            trackMesh.position.y = ms.yOff;
            trackMesh.userData.allowFloat = true;
            ring2Offset.add(trackMesh);
            trackGeo.dispose();

            const mx = Math.cos(ms.ang) * ms.rOrbit;
            const mz = Math.sin(ms.ang) * ms.rOrbit;
            const moonMesh = markNamedPart(makeMesh(
                `planet_moon_${ms.name}`,
                makeSmoothBlob(ms.rMoon, { wSeg: 14, hSeg: 10, amp: 0.04, seed: 50 + m * 13 }),
                ms.mat
            ));
            moonMesh.position.set(mx, ms.yOff, mz);
            moonMesh.userData.allowFloat = true;
            ring2Offset.add(moonMesh);

            const crater = makeMesh(`planet_moon_${ms.name}_crater`, craterGeo, matPlinth);
            crater.position.set(mx + ms.rMoon * 0.65, ms.yOff + ms.rMoon * 0.35, mz + ms.rMoon * 0.58);
            crater.lookAt(mx + ms.rMoon * 2, ms.yOff + ms.rMoon * 1.1, mz + ms.rMoon * 2);
            crater.userData.allowFloat = true;
            ring2Offset.add(crater);
        }
        craterGeo.dispose();
    }

    const topLabelY = L.planetY + L.rMeridian + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, topLabelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_ringed_planet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: L.hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: L.hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}