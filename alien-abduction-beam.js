// Asset: alien_abduction_beam | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Flicker MASK + Volumetric Hybrid
export const meta = {
    id: 'alien_abduction_beam',
    name: 'Alien Abduction Beam',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'tractor_beam', 'night_beacon'],
    sceneTags: ['vfx', 'scifi', 'alien', 'ufo', 'beam', 'vortex', 'tractor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abduction_lime', options: ['abduction_lime', 'plasma_cyan', 'void_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.15 },
        beamHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.5, max: 2.7, step: 0.3 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasEmitterCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Tractor Beam', values: { colorway: 'abduction_lime', accentColor: '', radius: 1.0, beamHeight: 2.1, debrisCount: 6, hasEmitterCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Scan Cone', values: { colorway: 'plasma_cyan', accentColor: '', radius: 0.7, beamHeight: 1.5, debrisCount: 4, hasEmitterCrown: false, nightMode: false } },
        grand_max: { label: 'Grand Mothership Pull', values: { colorway: 'void_magenta', accentColor: '', radius: 1.3, beamHeight: 2.7, debrisCount: 8, hasEmitterCrown: true, nightMode: false } },
        night_or_state: { label: 'Midnight Abduction Surge', values: { colorway: 'abduction_lime', accentColor: '#39FF6A', radius: 1.15, beamHeight: 2.4, debrisCount: 6, hasEmitterCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Open Plasma Funnel', values: { colorway: 'plasma_cyan', accentColor: '#00E5FF', radius: 1.15, beamHeight: 1.8, debrisCount: 8, hasEmitterCrown: false, nightMode: false } }
    },
    relatedAssets: ['ufo_flying_saucer', 'alien_gray_explorer', 'crop_circle_field_tile', 'plasma_portal_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeLightningBoltGeo, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abduction_lime', 'plasma_cyan', 'void_magenta'], 'abduction_lime');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.7, 1.3, 1.0);
    const beamHeight = clamp(options.beamHeight, 1.5, 2.7, 2.1);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasEmitterCrown = options.hasEmitterCrown !== undefined ? Boolean(options.hasEmitterCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, beamHeight, debrisCount, hasEmitterCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        abduction_lime: {
            ramp: ['#FFFFFF', '#C6FF99', '#39E65C', '#0A3D1E'],
            glow: '#42FF6B', hull: '#6E7B8C', trim: '#2E3642', debris: '#4C463E'
        },
        plasma_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#00A8FF', '#0D2154'],
            glow: '#00E5FF', hull: '#788596', trim: '#2B3545', debris: '#444B56'
        },
        void_magenta: {
            ramp: ['#FFF0FF', '#FF9EE6', '#D926A9', '#30083D'],
            glow: '#FF3B9A', hull: '#6A657A', trim: '#2B2638', debris: '#473D4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abduction_lime;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rRingInner: radius * 0.54,
        rRingOuter: radius * 0.96,
        rBeamBot: radius * 0.84,
        rBeamTop: radius * 0.34,
        rCrown: radius * 0.56,
        rCore: radius * 0.19,
        beamH: beamHeight,
        coreY: beamHeight * 0.44,
        crownY: beamHeight + 0.06 * radius,
        hoopTiers: debrisCount >= 8 ? 3 : 2,
        backingH: 0.022
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBeam = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_beam_backing', 'stone_mineral', {
        color: '#181E26', roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matDebris = makeMat('mat_beam_debris', 'stone_mineral', {
        color: pal.debris, roughness: 0.86, metalness: 0.05, microKind: 'stone'
    });
    const matHull = makeMat('mat_emitter_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.18, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_emitter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.24
    });
    const matHardware = makeMat('mat_emitter_hardware', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });

    const matRuneMask = makeMat('mat_beam_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_beam_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_beam_funnel_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_beam_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_beam_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matReticleDecal = makeCanvasDecal('mat_beam_reticle_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(4, w * 0.024);
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = Math.max(2, w * 0.014);
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.66, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            const r0 = k % 3 === 0 ? rMax * 0.28 : rMax * 0.72;
            const r1 = rMax * 0.96;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rMax * 0.48, cy + Math.sin(a) * rMax * 0.48, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const scrollSpeed = roleProfile.materialEffects ? roleProfile.materialEffects.scrollUV[1] : -1.2;
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.42, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.32] });
    registerMaterialEffect(matBeamMask, { scrollUV: [0, Math.abs(scrollSpeed) * 1.15], pulseHz: 1.9, pulseAmpRange: [0.72, 1.38] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abduction_lime;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beam_debris) matByName.mat_beam_debris.color.set(p.debris);
        if (matByName.mat_emitter_hull) matByName.mat_emitter_hull.color.set(p.hull);
        if (matByName.mat_emitter_trim) matByName.mat_emitter_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_beam_rune_mask', 0.85, 1.65],
            ['mat_beam_glyph_mask', 0.78, 1.55],
            ['mat_beam_funnel_mask', 0.72, 1.50],
            ['mat_beam_core_solid', 0.95, 1.80],
            ['mat_beam_halo_blend', 0.65, 1.35],
            ['mat_beam_reticle_decal', 0.55, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Ground Scorch Backing + Crop-Circle Reticle Decal + Ground Markers
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rRingOuter * 1.06, 0],
        [L.rRingOuter * 1.04, L.backingH * 0.75],
        [L.rRingOuter * 0.96, L.backingH],
        [0, L.backingH]
    ], 28);
    const backing = markNamedPart(makeMesh('vfx_ground_scorch_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const reticleDiameter = L.rRingOuter * 1.72;
    mountSurfaceDecal('vfx_crop_reticle_decal', backing, matReticleDecal, [reticleDiameter, reticleDiameter], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const markerGeo = makeRoundedBox(0.11 * L.rBase, 0.075 * L.rBase, 0.16 * L.rBase, 0.02 * L.rBase, { segments: 2, smoothness: 2.3, taper: 0.76 });
    const lampGeo = new THREE.OctahedronGeometry(0.026 * L.rBase, 0);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rPos = L.rRingOuter * 0.95;
        const anchor = makeMesh(`vfx_ground_anchor_${i + 1}`, markerGeo, matTrim);
        anchor.position.set(Math.cos(ang) * rPos, L.backingH + 0.022 * L.rBase, Math.sin(ang) * rPos);
        anchor.rotation.set(0, -ang + Math.PI * 0.5, 0);
        animGroup.add(anchor);

        const lamp = makeMesh(`vfx_anchor_lamp_${i + 1}`, lampGeo, matCoreSolid, false);
        lamp.position.set(Math.cos(ang) * (rPos - 0.03 * L.rBase), L.backingH + 0.062 * L.rBase, Math.sin(ang) * (rPos - 0.03 * L.rBase));
        animGroup.add(lamp);
    }
    markerGeo.dispose();
    lampGeo.dispose();

    // 2. Outer Counter-Rotating Tractor Ring & Levitating Debris
    const spinBase = roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 16;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.012, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: spinBase, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.74, L.rRingOuter * 0.98, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_tractor_ground_ring', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.88, L.rRingOuter * 0.94, 0.14 * L.rBase, {
            arcDeg: 105, startDeg: a * 120, waveCount: 3
        });
        const arcM = makeMesh(`vfx_lower_pulse_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.position.set(0, 0.05, 0);
        arcM.userData.allowFloat = true;
        ringOuterPivot.add(arcM);
        arcGeo.dispose();
    }

    const debrisGeoA = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * L.rBase, 0)));
    const debrisGeoB = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.095 * L.rBase, 0)));
    for (let i = 0; i < debrisCount; i++) {
        const t = (i + 0.5) / debrisCount;
        const ang = (i / debrisCount) * Math.PI * 2 + 0.32;
        const yLev = 0.18 + t * (L.beamH * 0.68);
        const rOrb = L.rBeamBot * (1 - t * 0.42) * (0.78 + (i % 2) * 0.14);
        const dMesh = makeMesh(`vfx_abducted_debris_${i + 1}`, i % 2 === 0 ? debrisGeoA : debrisGeoB, matDebris);
        dMesh.position.set(Math.cos(ang) * rOrb, yLev, Math.sin(ang) * rOrb);
        dMesh.rotation.set(0.35 + rand() * 0.6, ang + rand() * 0.5, 0.22 + rand() * 0.5);
        dMesh.scale.set(1.0 + (i % 3) * 0.12, 0.85 + ((i + 1) % 2) * 0.22, 0.95);
        dMesh.userData.allowFloat = true;
        ringOuterPivot.add(dMesh);
    }
    debrisGeoA.dispose();
    debrisGeoB.dispose();

    // 3. Inner Swirling Tractor Beam Funnel, Stepped Pulse Hoops & Arc Bolts
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.backingH + 0.025, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -Math.round(spinBase * 1.45), spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.9 }
    }));

    const funnelGeo = makeErodedVortexGeo(L.rBeamBot, L.rBeamTop, L.beamH * 0.96, {
        radialSeg: 22, heightSeg: 9, twistTurns: 1.35, waistPinch: 0.08
    });
    const funnelMesh = markNamedPart(makeMesh('vfx_tractor_beam_funnel', funnelGeo, matBeamMask, false));
    funnelMesh.userData.allowFloat = true;
    ringInnerPivot.add(funnelMesh);
    funnelGeo.dispose();

    for (let tier = 0; tier < L.hoopTiers; tier++) {
        const u = (tier + 1) / (L.hoopTiers + 1);
        const yTier = u * L.beamH * 0.92;
        const rAtTier = L.rBeamBot * (1 - u) + L.rBeamTop * u;
        for (let s = 0; s < 3; s++) {
            const hoopGeo = makeShockwaveRingGeo(rAtTier * 0.94, rAtTier * 1.14, 0.075 * L.rBase, {
                arcDeg: 102, startDeg: s * 120 + tier * 38, waveCount: 2
            });
            const hoopMesh = makeMesh(`vfx_tractor_hoop_${tier + 1}_${s + 1}`, hoopGeo, matGlyphMask, false);
            hoopMesh.position.set(0, yTier, 0);
            hoopMesh.userData.allowFloat = true;
            ringInnerPivot.add(hoopMesh);
            hoopGeo.dispose();
        }
    }

    for (let b = 0; b < 2; b++) {
        const ba = b * Math.PI + 0.45;
        const pBot = [Math.cos(ba) * L.rBeamBot * 0.56, 0.06, Math.sin(ba) * L.rBeamBot * 0.56];
        const pTop = [Math.cos(ba + 0.9) * L.rBeamTop * 0.62, L.beamH * 0.92, Math.sin(ba + 0.9) * L.rBeamTop * 0.62];
        const boltGeo = makeLightningBoltGeo(pBot, pTop, {
            segments: 8, jaggedness: 0.07 * L.rBase, radius: 0.018 * L.rBase, branches: 1, seed: 19 + b * 7
        });
        const boltMesh = makeMesh(`vfx_tractor_arc_bolt_${b + 1}`, boltGeo, matCoreSolid, false);
        boltMesh.userData.allowFloat = true;
        ringInnerPivot.add(boltMesh);
        boltGeo.dispose();
    }

    // 4. Levitating Containment Core (Y-Bobbing Prismatic Slide)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const coreShell = makeVolumetricShellPair('vfx_abduction_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    floatPivot.add(coreShell.group);
    orbGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_levitation_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.rBase, (m % 2 === 0 ? 0.13 : -0.13) * L.rBase, Math.sin(ma) * 0.34 * L.rBase);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Hovering UFO Tractor Projector Crown (Structure Knob)
    if (hasEmitterCrown) {
        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.65 }
        }));

        const hullGeo = makeLatheProfile([
            [0, 0.0],
            [L.rCrown * 0.52, 0.0],
            [L.rCrown * 0.94, 0.055 * L.rBase],
            [L.rCrown * 1.0, 0.125 * L.rBase],
            [L.rCrown * 0.76, 0.21 * L.rBase],
            [L.rCrown * 0.38, 0.26 * L.rBase],
            [0, 0.27 * L.rBase]
        ], 24);
        const hullMesh = markNamedPart(makeMesh('ufo_projector_hull', hullGeo, matHull));
        hullMesh.userData.allowFloat = true;
        rotorPivot.add(hullMesh);
        hullGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, -0.028 * L.rBase],
            [L.rCrown * 0.56, -0.028 * L.rBase],
            [L.rCrown * 0.62, 0.008 * L.rBase],
            [L.rCrown * 0.46, 0.014 * L.rBase],
            [0, 0.014 * L.rBase]
        ], 20);
        const bezelMesh = makeMesh('ufo_aperture_bezel', bezelGeo, matTrim);
        bezelMesh.userData.allowFloat = true;
        rotorPivot.add(bezelMesh);
        bezelGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, -0.044 * L.rBase],
            [L.rCrown * 0.26, -0.040 * L.rBase],
            [L.rCrown * 0.40, -0.018 * L.rBase],
            [0, -0.010 * L.rBase]
        ], 18);
        const lensMesh = makeMesh('ufo_projector_lens', lensGeo, matCoreSolid, false);
        lensMesh.userData.allowFloat = true;
        rotorPivot.add(lensMesh);
        lensGeo.dispose();

        const rimLightGeo = new THREE.OctahedronGeometry(0.042 * L.rBase, 1);
        for (let l = 0; l < 6; l++) {
            const la = (l / 6) * Math.PI * 2;
            const light = makeMesh(`ufo_rim_beacon_${l + 1}`, rimLightGeo, matCoreSolid, false);
            light.position.set(Math.cos(la) * L.rCrown * 0.92, 0.11 * L.rBase, Math.sin(la) * L.rCrown * 0.92);
            light.userData.allowFloat = true;
            rotorPivot.add(light);
        }
        rimLightGeo.dispose();

        for (let p = 0; p < 3; p++) {
            const pa = (p / 3) * Math.PI * 2 + Math.PI / 6;
            const ca = Math.cos(pa);
            const sa = Math.sin(pa);
            const prongPts = [
                [ca * L.rCrown * 0.72, 0.06 * L.rBase, sa * L.rCrown * 0.72],
                [ca * L.rCrown * 0.88, -0.04 * L.rBase, sa * L.rCrown * 0.88],
                [ca * L.rCrown * 0.62, -0.17 * L.rBase, sa * L.rCrown * 0.62]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.042 * L.rBase, 0.036 * L.rBase, 0.022 * L.rBase], 10, 8, {
                profile: 'd_trim', capEnds: true
            });
            const prongMesh = makeMesh(`ufo_emitter_prong_${p + 1}`, prongGeo, matHardware);
            prongMesh.userData.allowFloat = true;
            rotorPivot.add(prongMesh);
            prongGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', floatPivot, [0, 0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(backing, { name: 'col_beam_ground', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_beam_volume', type: 'capsule', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}