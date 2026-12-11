// Asset: paste_tube | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted commercial paste tube showcase with lofted crimp body, dual cap styles,
// brass winding key, swatch paste swirl, 512px front/back labels, and studio plinth.

export const meta = {
    id: 'paste_tube',
    name: 'Artisan Paste Tube Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product'],
    sceneTags: ['ecommerce', 'product', 'paste_tube', 'packaging', 'cosmetic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_fresh', options: ['mint_fresh', 'cobalt_studio', 'amber_botanical', 'clinical_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.96, step: 0.04 },
        capStyle: { type: 'select', group: 'structure', default: 'flip_top', options: ['flip_top', 'screw_cap'] },
        hasPlinthAndKey: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Fresh Studio', values: { colorway: 'mint_fresh', accentColor: '', tubeHeight: 0.78, capStyle: 'flip_top', hasPlinthAndKey: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clinical Travel Tube', values: { colorway: 'clinical_white', accentColor: '', tubeHeight: 0.60, capStyle: 'screw_cap', hasPlinthAndKey: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Botanical Balm', values: { colorway: 'amber_botanical', accentColor: '', tubeHeight: 0.94, capStyle: 'flip_top', hasPlinthAndKey: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Cobalt Night Display', values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', tubeHeight: 0.82, capStyle: 'flip_top', hasPlinthAndKey: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Artisan Octa-Cap Edition', values: { colorway: 'amber_botanical', accentColor: '#FF9E2C', tubeHeight: 0.72, capStyle: 'screw_cap', hasPlinthAndKey: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pump_dispenser_bottle', 'cream_jar_showcase', 'spray_mist_atomizer', 'cosmetic_dropper_vial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_fresh', 'cobalt_studio', 'amber_botanical', 'clinical_white'], 'mint_fresh');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeHeight = clamp(options.tubeHeight, 0.58, 0.96, 0.78);
    const capStyle = pick(options.capStyle, ['flip_top', 'screw_cap'], 'flip_top');
    const hasPlinthAndKey = options.hasPlinthAndKey !== undefined ? Boolean(options.hasPlinthAndKey) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeHeight, capStyle, hasPlinthAndKey, nightMode, scale: S });

    const PALETTES = {
        mint_fresh: {
            body: '#E8F6F1', cap: '#2E8B6E', metal: '#D4A24C', plinth: '#232830',
            paste: '#5CD6B5', glow: '#3FB99B', band: '#1F6E57', labelText: '#143D31',
            title: 'MINT PASTE', subtitle: 'BOTANICAL MINERAL GEL', vol: '75 ML / 2.5 FL OZ'
        },
        cobalt_studio: {
            body: '#E6EEF8', cap: '#2252A8', metal: '#B8C4D0', plinth: '#1E232C',
            paste: '#3A82F6', glow: '#00E5FF', band: '#183C82', labelText: '#12264A',
            title: 'COBALT PASTE', subtitle: 'STUDIO PIGMENT FORMULA', vol: '75 ML / 2.5 FL OZ'
        },
        amber_botanical: {
            body: '#F6ECDC', cap: '#6E4726', metal: '#D4A24C', plinth: '#2A221D',
            paste: '#E8A85A', glow: '#FF9E2C', band: '#8F5A2B', labelText: '#3A2312',
            title: 'AMBER BALM', subtitle: 'COLD-PRESSED REPAIR', vol: '75 ML / 2.5 FL OZ'
        },
        clinical_white: {
            body: '#F2F5F8', cap: '#3A414A', metal: '#B8C4D0', plinth: '#252B33',
            paste: '#8FD3F4', glow: '#00E5FF', band: '#3A5878', labelText: '#1A2636',
            title: 'DERMA PASTE', subtitle: 'CLINICAL BARRIER CARE', vol: '75 ML / 2.5 FL OZ'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_fresh;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPlinthAndKey ? 0.14 * S : 0;
    const capH = (capStyle === 'flip_top' ? 0.155 : 0.145) * S;
    const shoulderH = 0.068 * S;
    const bodyH = tubeHeight * S;
    const crimpH = 0.066 * S;
    const baseY = hasPlinthAndKey ? plinthH + 0.008 * S : 0;
    const capTopY = baseY + capH;
    const shoulderTopY = capTopY + shoulderH;
    const tubeTopY = shoulderTopY + bodyH;
    const crimpTopY = tubeTopY + crimpH;

    const L = strictLayout({
        S,
        plinthW: 0.82 * S,
        plinthH,
        plinthD: 0.56 * S,
        baseY,
        capH,
        rCap: 0.128 * S,
        rShoulder: 0.132 * S,
        rBody: 0.146 * S,
        capTopY,
        shoulderH,
        shoulderTopY,
        bodyH,
        tubeTopY,
        crimpH,
        crimpHalfW: 0.225 * S,
        crimpHalfD: 0.017 * S,
        crimpTopY,
        tubeOffsetX: hasPlinthAndKey ? -0.095 * S : 0,
        coasterX: 0.22 * S,
        coasterZ: 0.045 * S,
        rCoaster: 0.118 * S,
        coasterH: 0.024 * S,
        rKey: 0.028 * S,
        topY: crimpTopY + (hasPlinthAndKey ? 0.03 * S : 0)
    });

    const matTube = makeMat('mat_tube_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
    });
    const matCap = makeMat('mat_cap_polymer', 'secondary_trim', {
        color: pal.cap, roughness: 0.30, metalness: 0.04, hdrClearcoat: 0.45
    });
    const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matPlinth = makeMat('mat_plinth_base', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matPaste = makeMat('mat_paste_gel', 'primary_surface', {
        color: pal.paste, roughness: 0.12, metalness: 0.04, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matCoaster = makeMat('mat_swatch_coaster', 'stone_mineral', {
        color: '#EEF2F6', roughness: 0.48, metalness: 0.02, hdrClearcoat: 0.35
    });
    const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_fresh;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tube_body) matByName.mat_tube_body.color.set(p.body);
        if (matByName.mat_cap_polymer) matByName.mat_cap_polymer.color.set(p.cap);
        if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_paste_gel) matByName.mat_paste_gel.color.set(p.paste);
        if (matByName.mat_accent_glow) {
            matByName.mat_accent_glow.color.set(g);
            setDayEmissive(matByName.mat_accent_glow, g, 0.28);
            setNightEmissive(matByName.mat_accent_glow, g, 1.45);
        }
    });

    const segLathe = lodSeg(28, 16);
    const tubeGroup = mountPivotAtLocal('tube_assembly_pivot', animGroup, [L.tubeOffsetX, 0, 0], {
        role: 'showcase_hero', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });

    // 1. Studio Display Plinth, Spec Plaque & Extruded Paste Swatch (Optional Structure)
    if (hasPlinthAndKey) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'showcase_plinth_trim',
            makeRoundedBox(L.plinthW - 0.03 * S, 0.022 * S, L.plinthD - 0.03 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        );
        plinthTrim.position.set(0, L.plinthH + 0.005 * S, 0);
        animGroup.add(plinthTrim);

        const ledBar = makeMesh(
            'showcase_plinth_led',
            makeRoundedBox(L.plinthW * 0.52, 0.012 * S, 0.016 * S, 0.005 * S, 2, 2.4),
            matGlow,
            false
        );
        ledBar.position.set(0, L.plinthH + 0.008 * S, L.plinthD * 0.5 - 0.020 * S);
        animGroup.add(ledBar);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleRing = makeMesh(
            'showcase_cradle_ring',
            makeLatheProfile([
                [0, 0],
                [L.rCap * 1.18, 0],
                [L.rCap * 1.18, 0.018 * S],
                [L.rCap * 1.02, 0.026 * S],
                [0, 0.026 * S]
            ], segLathe),
            matMetal
        );
        cradleRing.position.set(L.tubeOffsetX, L.plinthH + 0.002 * S, 0);
        animGroup.add(cradleRing);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.tubeOffsetX, L.plinthH + 0.016 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rCap * 1.32, 0.010 * S, 8, lodSeg(32, 18));
        const orbitMesh = makeMesh('showcase_turntable_ring', orbitGeo, matMetal);
        orbitMesh.rotation.x = Math.PI * 0.5;
        ringPivot.add(orbitMesh);
        orbitGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_paste_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(pal.title, 34, h * 0.38, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px sans-serif';
            ctx2d.fillText(pal.vol, 34, h * 0.72, w - 68);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Ceramic swatch coaster + glossy extruded paste ribbon curl
        const coasterY = L.plinthH + 0.010 * S;
        const coaster = markNamedPart(makeMesh(
            'swatch_coaster',
            makeLatheProfile([
                [0, 0],
                [L.rCoaster * 0.94, 0],
                [L.rCoaster, 0.008 * S],
                [L.rCoaster, L.coasterH],
                [L.rCoaster * 0.88, L.coasterH],
                [L.rCoaster * 0.82, L.coasterH * 0.72],
                [0, L.coasterH * 0.72]
            ], segLathe),
            matCoaster
        ));
        coaster.position.set(L.coasterX, coasterY, L.coasterZ);
        animGroup.add(coaster);

        const swirlY = coasterY + L.coasterH * 0.68;
        const pasteCurve = [
            [L.coasterX - 0.058 * S, swirlY + 0.015 * S, L.coasterZ + 0.022 * S],
            [L.coasterX - 0.022 * S, swirlY + 0.022 * S, L.coasterZ + 0.036 * S],
            [L.coasterX + 0.026 * S, swirlY + 0.024 * S, L.coasterZ + 0.012 * S],
            [L.coasterX + 0.044 * S, swirlY + 0.022 * S, L.coasterZ - 0.024 * S],
            [L.coasterX + 0.008 * S, swirlY + 0.034 * S, L.coasterZ - 0.030 * S],
            [L.coasterX - 0.016 * S, swirlY + 0.056 * S, L.coasterZ - 0.006 * S],
            [L.coasterX + 0.006 * S, swirlY + 0.082 * S, L.coasterZ + 0.008 * S]
        ];
        const pasteRadii = [0.020 * S, 0.024 * S, 0.025 * S, 0.022 * S, 0.018 * S, 0.012 * S, 0.004 * S];
        const pasteSwirl = markNamedPart(makeMesh(
            'paste_swirl_ribbon',
            makeTaperedTube(pasteCurve, pasteRadii, lodSeg(26, 14), lodSeg(14, 10), { capEnds: true }),
            matPaste
        ));
        animGroup.add(pasteSwirl);
    }

    // 2. Sculpted Cap Assembly (Flip-Top or Fluted Octagonal Screw Cap)
    const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', tubeGroup, [0, L.baseY, 0], {
        role: 'cap_twist', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    if (capStyle === 'flip_top') {
        const capMesh = markNamedPart(makeMesh(
            'tube_cap_base',
            makeLatheProfile([
                [0, 0],
                [L.rCap * 0.90, 0],
                [L.rCap, 0.014 * S],
                [L.rCap, L.capH * 0.44],
                [L.rCap * 0.96, L.capH * 0.48],
                [L.rCap, L.capH * 0.52],
                [L.rCap, L.capH - 0.014 * S],
                [L.rCap * 0.92, L.capH],
                [0, L.capH]
            ], segLathe),
            matCap
        ));
        capPivot.add(capMesh);

        const capRim = makeMesh(
            'tube_cap_rim',
            makeLatheProfile([
                [0, L.capH * 0.445],
                [L.rCap * 1.022, L.capH * 0.445],
                [L.rCap * 1.022, L.capH * 0.515],
                [0, L.capH * 0.515]
            ], segLathe),
            matMetal
        );
        capPivot.add(capRim);

        const thumbRecess = makeMesh(
            'cap_thumb_recess',
            makeRecessedPanel(0.088 * S, 0.044 * S, 0.026 * S, 0.012 * S, 0.014 * S, 0.005 * S),
            matCap
        );
        thumbRecess.position.set(0, L.capH * 0.28, L.rCap - 0.008 * S);
        capPivot.add(thumbRecess);

        const thumbLip = makeMesh(
            'cap_thumb_lip',
            makeRoundedBox(0.068 * S, 0.014 * S, 0.020 * S, 0.005 * S, 2, 2.4),
            matMetal
        );
        thumbLip.position.set(0, L.capH * 0.48, L.rCap + 0.004 * S);
        capPivot.add(thumbLip);

        // Rear flip-top barrel hinge assembly for Back 3/4 detail
        for (const sx of [-1, 1]) {
            const knuckle = makeMesh(
                `cap_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.024 * S, 0.046 * S, 0.032 * S, 0.008 * S, 2, 2.4),
                matCap
            );
            knuckle.position.set(sx * 0.032 * S, L.capH * 0.48, -L.rCap - 0.004 * S);
            capPivot.add(knuckle);
        }
        const hingePin = makeMesh(
            'cap_hinge_pin',
            makeLatheProfile([
                [0, -0.052 * S],
                [0.010 * S, -0.052 * S],
                [0.010 * S, 0.052 * S],
                [0, 0.052 * S]
            ], 12),
            matMetal
        );
        hingePin.rotation.z = -Math.PI * 0.5;
        hingePin.position.set(0, L.capH * 0.48, -L.rCap - 0.010 * S);
        capPivot.add(hingePin);
    } else {
        const octPts = [];
        const sides = 8;
        for (let i = 0; i < sides; i++) {
            const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
            octPts.push([Math.cos(a) * L.rCap * 1.04, Math.sin(a) * L.rCap * 1.04]);
        }
        const octGeo = makeBeveledExtrude(octPts, L.capH, 0.012 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 });
        const octCap = markNamedPart(makeMesh('tube_cap_base', octGeo, matCap));
        octCap.position.set(0, L.capH * 0.5, 0);
        capPivot.add(octCap);

        const capRim = makeMesh(
            'tube_cap_rim',
            makeLatheProfile([
                [0, L.capH - 0.026 * S],
                [L.rCap * 1.02, L.capH - 0.026 * S],
                [L.rCap * 1.02, L.capH + 0.004 * S],
                [0, L.capH + 0.004 * S]
            ], segLathe),
            matMetal
        );
        capPivot.add(capRim);

        const ribGeo = makeRoundedBox(0.018 * S, L.capH * 0.72, 0.018 * S, 0.006 * S, 2, 2.3);
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const rib = makeMesh(`cap_grip_rib_${i}`, ribGeo, matCap);
            rib.position.set(Math.cos(a) * (L.rCap * 0.99), L.capH * 0.46, Math.sin(a) * (L.rCap * 0.99));
            rib.rotation.y = -a;
            capPivot.add(rib);
        }
        ribGeo.dispose();
    }

    // 3. Stepped Shoulder Dome & Metallic Neck Ring
    const shoulderDome = markNamedPart(makeMesh(
        'tube_shoulder_dome',
        makeLatheProfile([
            [0, L.capTopY - 0.012 * S],
            [L.rCap * 0.88, L.capTopY - 0.012 * S],
            [L.rCap * 0.94, L.capTopY + L.shoulderH * 0.25],
            [L.rShoulder * 1.04, L.capTopY + L.shoulderH * 0.72],
            [L.rShoulder * 1.02, L.shoulderTopY + 0.014 * S],
            [0, L.shoulderTopY + 0.014 * S]
        ], segLathe),
        matTube
    ));
    tubeGroup.add(shoulderDome);

    const shoulderRing = makeMesh(
        'tube_shoulder_ring',
        makeLatheProfile([
            [0, L.shoulderTopY - 0.008 * S],
            [L.rShoulder * 1.065, L.shoulderTopY - 0.008 * S],
            [L.rShoulder * 1.075, L.shoulderTopY + 0.004 * S],
            [L.rShoulder * 1.055, L.shoulderTopY + 0.016 * S],
            [0, L.shoulderTopY + 0.016 * S]
        ], segLathe),
        matMetal
    );
    tubeGroup.add(shoulderRing);

    const neckCollar = makeMesh(
        'tube_neck_collar',
        makeLatheProfile([
            [0, L.capTopY - 0.004 * S],
            [L.rCap * 0.96, L.capTopY - 0.004 * S],
            [L.rCap * 0.96, L.capTopY + 0.018 * S],
            [0, L.capTopY + 0.018 * S]
        ], segLathe),
        matMetal
    );
    tubeGroup.add(neckCollar);

    // 4. Sculpted Lofted Tube Body (Round Shoulder -> Wide Flat Pinch Crimp)
    const circlePts = [];
    const ringSeg = lodSeg(28, 18);
    for (let i = 0; i < ringSeg; i++) {
        const a = (i / ringSeg) * Math.PI * 2;
        circlePts.push([Math.cos(a), Math.sin(a)]);
    }
    const tubeGeo = makeLoftSurface(
        [
            [0, L.shoulderTopY - 0.012 * S, 0],
            [0, L.shoulderTopY + L.bodyH * 0.16, 0],
            [0, L.shoulderTopY + L.bodyH * 0.42, 0],
            [0, L.shoulderTopY + L.bodyH * 0.72, 0],
            [0, L.shoulderTopY + L.bodyH * 0.90, 0],
            [0, L.tubeTopY + 0.012 * S, 0]
        ],
        [
            { t: 0.00, profile: circlePts, scaleX: L.rShoulder * 1.01, scaleY: L.rShoulder * 1.01 },
            { t: 0.16, profile: circlePts, scaleX: L.rBody * 1.03, scaleY: L.rBody * 0.98 },
            { t: 0.42, profile: circlePts, scaleX: L.rBody * 1.15, scaleY: L.rBody * 0.80 },
            { t: 0.72, profile: circlePts, scaleX: L.rBody * 1.35, scaleY: L.rBody * 0.50 },
            { t: 0.90, profile: circlePts, scaleX: L.rBody * 1.49, scaleY: L.rBody * 0.22 },
            { t: 1.00, profile: circlePts, scaleX: L.crimpHalfW * 0.98, scaleY: L.crimpHalfD }
        ],
        {
            tubularSeg: lodSeg(26, 16),
            radialSeg: ringSeg,
            normalHint: [1, 0, 0],
            binormalHint: [0, 0, 1],
            smoothCapNormals: true
        }
    );
    const tubeBody = markNamedPart(makeMesh('tube_body_loft', tubeGeo, matTube));
    tubeGroup.add(tubeBody);

    // 5. Front & Back 512px Product Labels (Conformed Surface Decals)
    const matLabelFront = makeCanvasDecal('mat_tube_label_front', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        // Clean studio border frame
        ctx2d.fillStyle = pal.band;
        ctx2d.fillRect(28, 34, w - 56, 76);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OPENPOLY LAB', w * 0.5, 72, w - 96);

        // Minimalist geometric droplet emblem
        ctx2d.fillStyle = pal.paste;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, 206, 56, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.band;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.46, 188, 16, 0, Math.PI * 2);
        ctx2d.fill();

        // Main product typography
        ctx2d.fillStyle = pal.labelText;
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.fillText(pal.title, w * 0.5, 324, w - 64);

        ctx2d.fillStyle = pal.band;
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText(pal.subtitle, w * 0.5, 376, w - 72);

        // Bottom metric rule
        ctx2d.fillStyle = pal.band;
        ctx2d.fillRect(72, 418, w - 144, 6);
        ctx2d.fillStyle = pal.labelText;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText(pal.vol, w * 0.5, 456, w - 80);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.04 });

    const labelW = L.rBody * 1.62;
    const labelH = L.bodyH * 0.64;
    mountSurfaceDecal('tube_label_front', tubeBody, matLabelFront, [labelW, labelH], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, -0.02 * S], parent: tubeGroup
    });

    const matLabelBack = makeCanvasDecal('mat_tube_label_back', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.band;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(32, 32, w - 64, h - 64);

        ctx2d.fillStyle = pal.labelText;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DIRECTIONS & FORMULA', 56, 84, w - 112);

        ctx2d.fillStyle = pal.band;
        for (let i = 0; i < 5; i++) {
            ctx2d.fillRect(56, 128 + i * 32, (w - 112) * (i === 4 ? 0.65 : 1.0), 12);
        }

        // Barcode graphic
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(56, 318, w - 112, 118);
        ctx2d.fillStyle = '#181C22';
        const bars = [10, 4, 14, 6, 4, 12, 6, 10, 4, 16, 6, 4, 12, 8, 4, 14, 6, 10, 4, 12];
        let bx = 78;
        for (let i = 0; i < bars.length; i++) {
            if (i % 2 === 0) ctx2d.fillRect(bx, 334, bars[i], 76);
            bx += bars[i] + 5;
        }
        ctx2d.font = '600 22px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('8 809124 007521', w * 0.5, 424, w - 120);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.02 });

    mountSurfaceDecal('tube_label_back', tubeBody, matLabelBack, [labelW * 0.94, labelH * 0.92], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, -0.02 * S], parent: tubeGroup
    });

    // 6. Crimped Heat-Seal Tail with Sculpted Ribs & Corner Notches
    const crimpFin = markNamedPart(makeMesh(
        'tube_crimp_fin',
        makeRoundedBox(L.crimpHalfW * 2.0, L.crimpH, L.crimpHalfD * 1.9, 0.007 * S, 2, 2.3),
        matTube
    ));
    crimpFin.position.set(0, L.tubeTopY + L.crimpH * 0.46, 0);
    tubeGroup.add(crimpFin);

    const crimpRibGeo = makeRoundedBox(0.014 * S, L.crimpH * 0.72, L.crimpHalfD * 2.45, 0.005 * S, 2, 2.2);
    for (let i = 0; i < 7; i++) {
        const u = (i / 6) * 2 - 1;
        const rib = makeMesh(`tube_crimp_rib_${i}`, crimpRibGeo, matCap);
        rib.position.set(u * (L.crimpHalfW * 0.80), L.tubeTopY + L.crimpH * 0.48, 0);
        tubeGroup.add(rib);
    }
    crimpRibGeo.dispose();

    const notchGeo = makeRoundedBox(0.024 * S, 0.024 * S, L.crimpHalfD * 2.15, 0.005 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const notch = makeMesh(`tube_crimp_notch_${sx > 0 ? 'l' : 'r'}`, notchGeo, matMetal);
        notch.position.set(sx * (L.crimpHalfW - 0.008 * S), L.tubeTopY + L.crimpH * 0.72, 0);
        tubeGroup.add(notch);
    }
    notchGeo.dispose();

    const batchStamp = makeMesh(
        'tube_batch_stamp',
        makeRoundedBox(L.crimpHalfW * 0.92, 0.018 * S, 0.010 * S, 0.004 * S, 2, 2.2),
        matMetal
    );
    batchStamp.position.set(0, L.tubeTopY + L.crimpH * 0.48, -L.crimpHalfD - 0.004 * S);
    tubeGroup.add(batchStamp);

    // 7. Brass Tube-Squeezer Winding Key (Asymmetric Hero Accent on Crimped Tail)
    if (hasPlinthAndKey) {
        const keyPivot = markNamedPart(mountPivotAtLocal('key_pivot', tubeGroup, [0, L.tubeTopY + L.crimpH * 0.56, 0], {
            role: 'winding_key', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-180, 180] }
        }));

        const keyHalfLen = L.crimpHalfW + 0.036 * S;
        const barrel = makeMesh(
            'squeezer_key_barrel',
            makeLatheProfile([
                [0, -keyHalfLen],
                [L.rKey * 0.85, -keyHalfLen],
                [L.rKey, -keyHalfLen + 0.010 * S],
                [L.rKey, keyHalfLen - 0.010 * S],
                [L.rKey * 0.85, keyHalfLen],
                [0, keyHalfLen]
            ], lodSeg(18, 12)),
            matMetal
        );
        barrel.rotation.z = -Math.PI * 0.5;
        keyPivot.add(barrel);

        const endCollar = makeMesh(
            'squeezer_key_collar',
            makeLatheProfile([
                [0, -keyHalfLen - 0.016 * S],
                [L.rKey * 1.32, -keyHalfLen - 0.016 * S],
                [L.rKey * 1.32, -keyHalfLen + 0.016 * S],
                [0, -keyHalfLen + 0.016 * S]
            ], lodSeg(18, 12)),
            matMetal
        );
        endCollar.rotation.z = -Math.PI * 0.5;
        keyPivot.add(endCollar);

        // Asymmetric sculpted bow handle on +X side
        const bowPts = [
            [0.0, -0.024 * S],
            [0.042 * S, -0.056 * S],
            [0.105 * S, -0.062 * S],
            [0.128 * S, -0.030 * S],
            [0.128 * S, 0.030 * S],
            [0.105 * S, 0.062 * S],
            [0.042 * S, 0.056 * S],
            [0.0, 0.024 * S]
        ];
        const bowHole = [
            [0.042 * S, -0.024 * S],
            [0.088 * S, -0.028 * S],
            [0.088 * S, 0.028 * S],
            [0.042 * S, 0.024 * S]
        ];
        const bowGeo = makeBeveledExtrude(bowPts, 0.022 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [bowHole]
        });
        const bowMesh = markNamedPart(makeMesh('squeezer_key_bow', bowGeo, matMetal));
        bowMesh.position.set(keyHalfLen - 0.014 * S, 0, 0);
        keyPivot.add(bowMesh);

        const bowSpine = makeMesh(
            'squeezer_key_spine',
            makeRoundedBox(0.036 * S, 0.022 * S, 0.030 * S, 0.006 * S, 2, 2.3),
            matCap
        );
        bowSpine.position.set(keyHalfLen + 0.006 * S, 0, 0);
        keyPivot.add(bowSpine);
    }

    // 8. Standard Showcase Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [L.tubeOffsetX, L.topY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_paste_tube_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}