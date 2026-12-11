// Asset: amber_vitamin_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial apothecary amber vitamin bottle showcase with translucent glass, inner softgels, ribbed cap & optional podium.

export const meta = {
    id: 'amber_vitamin_bottle',
    name: 'Amber Vitamin Bottle',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_packaging', 'twist_cap'],
    sceneTags: ['vitamin', 'bottle', 'amber', 'apothecary', 'supplement', 'ecommerce', 'product', 'wellness', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apothecary_amber', options: ['apothecary_amber', 'botanical_emerald', 'clinical_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bottleTallness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasSpilledCapsules: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apothecary Amber Hero',
            values: { colorway: 'apothecary_amber', accentColor: '', bottleTallness: 1.0, hasPedestal: true, hasSpilledCapsules: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Emerald Jar',
            values: { colorway: 'botanical_emerald', accentColor: '', bottleTallness: 0.82, hasPedestal: false, hasSpilledCapsules: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Apothecary Edition',
            values: { colorway: 'apothecary_amber', accentColor: '#FF9E2C', bottleTallness: 1.22, hasPedestal: true, hasSpilledCapsules: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Clinical Showcase',
            values: { colorway: 'clinical_cobalt', accentColor: '#00E5FF', bottleTallness: 1.05, hasPedestal: true, hasSpilledCapsules: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Botanical Countertop Set',
            values: { colorway: 'botanical_emerald', accentColor: '', bottleTallness: 1.15, hasPedestal: false, hasSpilledCapsules: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['glass_dropper_serum', 'minimalist_pill_organizer', 'frosted_skincare_jar', 'herbal_tea_tin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apothecary_amber', 'botanical_emerald', 'clinical_cobalt'], 'apothecary_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bottleTallness = clamp(options.bottleTallness, 0.82, 1.22, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasSpilledCapsules = options.hasSpilledCapsules !== undefined ? Boolean(options.hasSpilledCapsules) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bottleTallness, hasPedestal, hasSpilledCapsules, nightMode, scale: S });

    const PALETTES = {
        apothecary_amber: {
            glass: '#B85414',
            baseGlass: '#5C2608',
            fill: '#9C420E',
            softgel: '#F09A24',
            softgelAlt: '#FAF2DF',
            label: '#FAF3E3',
            labelInk: '#2B1F17',
            labelBand: '#C96A24',
            metal: '#D4A24C',
            cap: '#2D2622',
            plinth: '#2A2421',
            pad: '#3E332D',
            glow: '#FF9E2C',
            title: 'VITA-D3+',
            subtitle: '1000 IU · DAILY COMPLEX'
        },
        botanical_emerald: {
            glass: '#1F6F4A',
            baseGlass: '#0F3D28',
            fill: '#1A593B',
            softgel: '#6BB84D',
            softgelAlt: '#F2F7EE',
            label: '#F3F7F0',
            labelInk: '#1A2B22',
            labelBand: '#2E7D54',
            metal: '#C9A85C',
            cap: '#1E2D26',
            plinth: '#222B27',
            pad: '#314039',
            glow: '#3FB950',
            title: 'HERB-B12',
            subtitle: 'ORGANIC · BOTANICAL'
        },
        clinical_cobalt: {
            glass: '#1F4FA3',
            baseGlass: '#102854',
            fill: '#183D80',
            softgel: '#3A94E8',
            softgelAlt: '#F0F6FC',
            label: '#F6F9FC',
            labelInk: '#172233',
            labelBand: '#2B62BD',
            metal: '#B8C4D0',
            cap: '#232A36',
            plinth: '#1F2530',
            pad: '#2D3645',
            glow: '#00E5FF',
            title: 'OMEGA-3',
            subtitle: 'ULTRA PURE · 1200 MG'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apothecary_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.92 * S,
        plinthH: 0.13 * S,
        plinthD: 0.68 * S,
        footH: 0.024 * S,
        padH: 0.022 * S,
        rBody: 0.215 * S,
        bodyH: 0.56 * S * bottleTallness,
        shoulderH: 0.175 * S,
        neckH: 0.095 * S,
        rNeck: 0.122 * S,
        capH: 0.165 * S,
        rCap: 0.148 * S,
        rSoftgel: 0.024 * S,
        softgelHalfLen: 0.036 * S,
        rDish: 0.092 * S,
        dishH: 0.026 * S
    });

    const matGlass = makeMat('mat_amber_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.60,
        depthWrite: false,
        side: THREE.FrontSide,
        hdrClearcoat: 0.92,
        hdrClearcoatRoughness: 0.06,
        renderOrder: 6
    });
    const matBaseGlass = makeMat('mat_bottle_base_glass', 'primary_surface', {
        color: pal.baseGlass,
        roughness: 0.16,
        metalness: 0.10,
        hdrClearcoat: 0.75
    });
    const matInnerFill = makeMat('mat_inner_vitamin_fill', 'primary_surface', {
        color: pal.fill,
        roughness: 0.26,
        metalness: 0.06,
        hdrClearcoat: 0.55
    });
    const matSoftgel = makeMat('mat_vitamin_softgel', 'primary_surface', {
        color: pal.softgel,
        roughness: 0.14,
        metalness: 0.06,
        hdrClearcoat: 0.88,
        hdrClearcoatRoughness: 0.08
    });
    const matSoftgelAlt = makeMat('mat_vitamin_softgel_alt', 'secondary_trim', {
        color: pal.softgelAlt,
        roughness: 0.22,
        metalness: 0.04,
        hdrClearcoat: 0.65
    });
    const matLabel = makeMat('mat_apothecary_label', 'cloth_accent', {
        color: pal.label,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCap = makeMat('mat_bottle_cap', 'secondary_trim', {
        color: pal.cap,
        roughness: 0.54,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_showcase_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'rubber'
    });
    const matPad = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.pad,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_showcase_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_bottle_front_label_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.label;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = pal.labelInk;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(32, 32, w - 64, h - 64);

        ctx2d.fillStyle = pal.labelBand;
        ctx2d.fillRect(34, 34, w - 68, 72);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('APOTHECARY RESERVE', w * 0.5, 70, w - 96);

        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, 168, 36, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.metal;
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 144);
        ctx2d.lineTo(w * 0.5 + 16, 168);
        ctx2d.lineTo(w * 0.5, 192);
        ctx2d.lineTo(w * 0.5 - 16, 168);
        ctx2d.closePath();
        ctx2d.fillStyle = pal.label;
        ctx2d.fill();

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.fillText(pal.title, w * 0.5, 272, w - 90);

        ctx2d.fillStyle = pal.labelBand;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText(pal.subtitle, w * 0.5, 336, w - 96);

        ctx2d.strokeStyle = pal.labelInk;
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(74, 376);
        ctx2d.lineTo(w - 74, 376);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText('90 SOFTGELS · LAB TESTED', w * 0.5, 420, w - 100);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04 });

    const matBackDecal = makeCanvasDecal('mat_bottle_back_label_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.label;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.labelInk;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);

        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUPPLEMENT FACTS', 48, 72, w - 96);

        ctx2d.fillRect(46, 102, w - 92, 10);
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('Serving Size: 1 Softgel', 48, 138, w - 96);
        ctx2d.fillText('Servings Per Container: 90', 48, 172, w - 96);
        ctx2d.fillRect(46, 198, w - 92, 5);

        const rows = [
            ['Vitamin D3 (Cholecalciferol)', '25 mcg'],
            ['Organic Olive Carrier Oil', '320 mg'],
            ['Daily Botanical Blend', '45 mg']
        ];
        rows.forEach(([labelText, valText], idx) => {
            const ry = 234 + idx * 44;
            ctx2d.font = '600 20px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(labelText, 48, ry, w - 190);
            ctx2d.textAlign = 'right';
            ctx2d.fillText(valText, w - 48, ry, 120);
            ctx2d.fillRect(46, ry + 20, w - 92, 2);
        });

        for (let i = 0; i < 28; i++) {
            const bx = 66 + i * 13.5;
            const bw = (i % 3 === 0) ? 7 : 4;
            ctx2d.fillRect(bx, 384, bw, 72);
        }
    }, { width: 512, height: 512, roughness: 0.76, metalness: 0.02 });

    const matCapEmblem = makeCanvasDecal('mat_cap_crown_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.cap;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - 58);
        ctx2d.lineTo(cx + 38, cy);
        ctx2d.lineTo(cx, cy + 58);
        ctx2d.lineTo(cx - 38, cy);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = pal.cap;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apothecary_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_amber_glass) matByName.mat_amber_glass.color.set(p.glass);
        if (matByName.mat_bottle_base_glass) matByName.mat_bottle_base_glass.color.set(p.baseGlass);
        if (matByName.mat_inner_vitamin_fill) matByName.mat_inner_vitamin_fill.color.set(p.fill);
        if (matByName.mat_vitamin_softgel) matByName.mat_vitamin_softgel.color.set(p.softgel);
        if (matByName.mat_vitamin_softgel_alt) matByName.mat_vitamin_softgel_alt.color.set(p.softgelAlt);
        if (matByName.mat_apothecary_label) matByName.mat_apothecary_label.color.set(p.label);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_bottle_cap) matByName.mat_bottle_cap.color.set(p.cap);
        if (matByName.mat_showcase_plinth) matByName.mat_showcase_plinth.color.set(p.plinth);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.pad);
        if (matByName.mat_showcase_glow) {
            matByName.mat_showcase_glow.color.set(g);
            setDayEmissive(matByName.mat_showcase_glow, g, 0.28);
            setNightEmissive(matByName.mat_showcase_glow, g, 1.45);
        }
    });

    const radialSeg = lodSeg(28, 16);
    const smallSeg = lodSeg(16, 10);

    let surfaceTopY = 0;
    if (hasPedestal) {
        const plinthBotY = L.footH * 0.60;
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.044 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, plinthBotY + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTopY = plinthBotY + L.plinthH;
        const velvetPad = markNamedPart(makeMesh(
            'showcase_plinth_velvet_pad',
            makeRoundedBox(L.plinthW * 0.88, L.padH, L.plinthD * 0.84, 0.018 * S, 2, 2.5),
            matPad
        ));
        velvetPad.position.set(0, plinthTopY + L.padH * 0.5 - 0.004 * S, 0);
        animGroup.add(velvetPad);

        surfaceTopY = plinthTopY + L.padH - 0.004 * S;

        const glowRingGeo = new THREE.TorusGeometry(L.rBody + 0.022 * S, 0.0075 * S, 8, radialSeg);
        const glowRing = markNamedPart(makeMesh('showcase_plinth_glow_ring', glowRingGeo, matGlow, false));
        glowRing.rotation.x = Math.PI * 0.5;
        glowRing.position.set(0, surfaceTopY + 0.003 * S, 0);
        animGroup.add(glowRing);
        glowRingGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaqueDecal = makeCanvasDecal('mat_showcase_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#15181F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(`${pal.title} · APOTHECARY`, w * 0.5, h * 0.42, w - 52);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px sans-serif';
            ctx2d.fillText(pal.subtitle, w * 0.5, h * 0.74, w - 52);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const bottleBaseY = hasPedestal ? surfaceTopY - 0.006 * S : 0;
    const shoulderTopY = L.bodyH + L.shoulderH;
    const neckTopY = shoulderTopY + L.neckH;

    const glassProfile = [
        [0, 0.014 * S],
        [L.rBody * 0.72, 0.012 * S],
        [L.rBody * 0.88, 0],
        [L.rBody * 0.96, 0.008 * S],
        [L.rBody, 0.036 * S],
        [L.rBody, L.bodyH],
        [L.rBody * 0.985, L.bodyH + L.shoulderH * 0.20],
        [L.rBody * 0.89, L.bodyH + L.shoulderH * 0.50],
        [L.rBody * 0.73, L.bodyH + L.shoulderH * 0.78],
        [L.rNeck * 1.06, shoulderTopY],
        [L.rNeck, shoulderTopY + L.neckH * 0.14],
        [L.rNeck, neckTopY - 0.018 * S],
        [L.rNeck * 1.09, neckTopY - 0.010 * S],
        [L.rNeck * 1.09, neckTopY],
        [0, neckTopY]
    ];
    const bottleGlass = markNamedPart(makeMesh('bottle_amber_glass_shell', makeLatheProfile(glassProfile, radialSeg), matGlass));
    bottleGlass.position.set(0, bottleBaseY, 0);
    animGroup.add(bottleGlass);

    const baseGlassH = 0.052 * S;
    const baseGlassProfile = [
        [0, 0.004 * S],
        [L.rBody * 0.86, 0.004 * S],
        [L.rBody * 0.92, 0.016 * S],
        [L.rBody * 0.92, baseGlassH],
        [L.rBody * 0.78, baseGlassH + 0.008 * S],
        [0, baseGlassH + 0.010 * S]
    ];
    const baseGlass = markNamedPart(makeMesh('bottle_base_thick_glass', makeLatheProfile(baseGlassProfile, radialSeg), matBaseGlass));
    baseGlass.position.set(0, bottleBaseY, 0);
    animGroup.add(baseGlass);

    const fillBotY = baseGlassH + 0.004 * S;
    const fillTopY = L.bodyH * 0.72;
    const rFill = L.rBody - 0.024 * S;
    const fillProfile = [
        [0, fillBotY],
        [rFill * 0.96, fillBotY],
        [rFill, fillBotY + 0.024 * S],
        [rFill, fillTopY - 0.026 * S],
        [rFill * 0.88, fillTopY],
        [0, fillTopY + 0.012 * S]
    ];
    const innerFill = markNamedPart(makeMesh('bottle_inner_core_fill', makeLatheProfile(fillProfile, smallSeg), matInnerFill));
    innerFill.position.set(0, bottleBaseY, 0);
    animGroup.add(innerFill);

    const softgelProfile = [
        [0, -L.softgelHalfLen],
        [L.rSoftgel * 0.65, -L.softgelHalfLen * 0.88],
        [L.rSoftgel, -L.softgelHalfLen * 0.52],
        [L.rSoftgel, L.softgelHalfLen * 0.52],
        [L.rSoftgel * 0.65, L.softgelHalfLen * 0.88],
        [0, L.softgelHalfLen]
    ];
    const softgelGeo = makeLatheProfile(softgelProfile, smallSeg);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bottleBaseY + fillTopY + 0.024 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.65 }
    }));

    const innerOffsets = [
        [0.082 * S, 0.002 * S, 0.052 * S, 0.45, 0.3, 1.15],
        [-0.078 * S, 0.008 * S, 0.064 * S, -0.35, 1.1, 1.35],
        [0.015 * S, 0.014 * S, -0.088 * S, 0.62, -0.5, 1.25],
        [-0.088 * S, -0.004 * S, -0.048 * S, -0.50, 0.7, 1.40],
        [0.074 * S, 0.010 * S, -0.056 * S, 0.38, -1.2, 1.10],
        [0.002 * S, 0.022 * S, 0.014 * S, 0.25, 0.6, 1.48]
    ];
    innerOffsets.forEach(([ox, oy, oz, rx, ry, rz], idx) => {
        const capMesh = makeMesh(`inner_softgel_${idx}`, softgelGeo, idx % 2 === 0 ? matSoftgel : matSoftgelAlt, false);
        capMesh.position.set(ox, oy, oz);
        capMesh.rotation.set(rx, ry, rz);
        corePivot.add(capMesh);
    });

    const labelBotY = L.bodyH * 0.14;
    const labelTopY = L.bodyH * 0.88;
    const rLabelIn = L.rBody + 0.0015 * S;
    const rLabelOut = L.rBody + 0.0065 * S;
    const labelProfile = [
        [rLabelIn, labelBotY],
        [rLabelOut, labelBotY],
        [rLabelOut, labelTopY],
        [rLabelIn, labelTopY],
        [rLabelIn, labelBotY]
    ];
    const labelSleeve = markNamedPart(makeMesh('bottle_wrap_label_sleeve', makeLatheProfile(labelProfile, radialSeg), matLabel));
    labelSleeve.position.set(0, bottleBaseY, 0);
    animGroup.add(labelSleeve);

    const trimThick = 0.012 * S;
    const rTrimOut = rLabelOut + 0.0035 * S;
    for (const [tag, ty] of [['bot', labelBotY + trimThick * 0.4], ['top', labelTopY - trimThick * 0.4]]) {
        const trimProfile = [
            [rLabelOut - 0.001 * S, ty - trimThick * 0.5],
            [rTrimOut, ty - trimThick * 0.38],
            [rTrimOut, ty + trimThick * 0.38],
            [rLabelOut - 0.001 * S, ty + trimThick * 0.5],
            [rLabelOut - 0.001 * S, ty - trimThick * 0.5]
        ];
        const trimRing = makeMesh(`bottle_label_trim_${tag}`, makeLatheProfile(trimProfile, radialSeg), matMetal);
        trimRing.position.set(0, bottleBaseY, 0);
        animGroup.add(trimRing);
    }

    const labelZoneH = (labelTopY - labelBotY) * 0.84;
    const decalW = L.rBody * 1.38;
    mountSurfaceDecal('bottle_front_label_decal', labelSleeve, matFrontDecal, [decalW, labelZoneH], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: true, conformSegX: 14, conformSegY: 4, parent: animGroup
    });
    mountSurfaceDecal('bottle_back_nutrition_decal', labelSleeve, matBackDecal, [decalW * 0.92, labelZoneH * 0.94], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: true, conformSegX: 14, conformSegY: 4, parent: animGroup
    });

    const collarY = shoulderTopY + 0.008 * S;
    const collarProfile = [
        [L.rNeck - 0.004 * S, collarY - 0.014 * S],
        [L.rNeck + 0.020 * S, collarY - 0.012 * S],
        [L.rNeck + 0.022 * S, collarY + 0.012 * S],
        [L.rNeck - 0.004 * S, collarY + 0.014 * S],
        [L.rNeck - 0.004 * S, collarY - 0.014 * S]
    ];
    const shoulderCollar = markNamedPart(makeMesh('bottle_shoulder_collar_ring', makeLatheProfile(collarProfile, radialSeg), matMetal));
    shoulderCollar.position.set(0, bottleBaseY, 0);
    animGroup.add(shoulderCollar);

    const tamperTab = makeMesh('bottle_tamper_seal_tab', makeRoundedBox(0.032 * S, 0.056 * S, 0.014 * S, 0.004 * S, 2, 2.4), matMetal);
    tamperTab.position.set(L.rNeck + 0.018 * S, bottleBaseY + collarY - 0.012 * S, 0.042 * S);
    tamperTab.rotation.set(0.18, 0.35, -0.14);
    animGroup.add(tamperTab);

    for (let t = 0; t < 2; t++) {
        const ty = shoulderTopY + 0.032 * S + t * 0.022 * S;
        const threadGeo = new THREE.TorusGeometry(L.rNeck + 0.006 * S, 0.006 * S, 6, smallSeg);
        const threadMesh = makeMesh(`bottle_neck_thread_${t + 1}`, threadGeo, matBaseGlass);
        threadMesh.rotation.x = Math.PI * 0.5;
        threadMesh.position.set(0, bottleBaseY + ty, 0);
        animGroup.add(threadMesh);
        threadGeo.dispose();
    }

    const capBaseY = bottleBaseY + neckTopY - 0.036 * S;
    const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', animGroup, [0, capBaseY, 0], {
        role: 'cap_twist',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const capProfile = [
        [0, 0.008 * S],
        [L.rCap * 0.84, 0.008 * S],
        [L.rCap * 0.96, 0],
        [L.rCap, 0.014 * S],
        [L.rCap, L.capH - 0.024 * S],
        [L.rCap * 0.92, L.capH - 0.006 * S],
        [L.rCap * 0.80, L.capH],
        [0, L.capH]
    ];
    const capBody = markNamedPart(makeMesh('bottle_cap_body', makeLatheProfile(capProfile, radialSeg), matCap));
    capPivot.add(capBody);

    const rInlay = L.rCap * 0.72;
    const inlayH = 0.014 * S;
    const inlayProfile = [
        [0, 0],
        [rInlay, 0],
        [rInlay, inlayH * 0.72],
        [rInlay * 0.92, inlayH],
        [0, inlayH]
    ];
    const capInlay = markNamedPart(makeMesh('bottle_cap_crown_inlay', makeLatheProfile(inlayProfile, radialSeg), matMetal));
    capInlay.position.set(0, L.capH - 0.004 * S, 0);
    capPivot.add(capInlay);

    const capEmblemDiam = rInlay * 2 * 0.86;
    mountSurfaceDecal('bottle_cap_crown_emblem', capInlay, matCapEmblem, [capEmblemDiam, capEmblemDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: capPivot
    });

    const ribCount = 12;
    const ribGeo = makeRoundedBox(0.014 * S, L.capH * 0.70, 0.016 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        const rib = makeMesh(`cap_grip_rib_${i}`, ribGeo, matCap);
        rib.position.set(Math.sin(ang) * (L.rCap - 0.002 * S), L.capH * 0.48, Math.cos(ang) * (L.rCap - 0.002 * S));
        rib.rotation.y = ang;
        capPivot.add(rib);
    }
    ribGeo.dispose();

    if (hasSpilledCapsules) {
        const dishX = 0.295 * S;
        const dishZ = 0.145 * S;
        const dishY = hasPedestal ? surfaceTopY - 0.004 * S : 0;
        const dishProfile = [
            [0, 0],
            [L.rDish * 0.76, 0],
            [L.rDish, L.dishH * 0.72],
            [L.rDish, L.dishH],
            [L.rDish * 0.88, L.dishH],
            [L.rDish * 0.68, L.dishH * 0.36],
            [0, L.dishH * 0.32]
        ];
        const dosingDish = markNamedPart(makeMesh('brass_dosing_dish', makeLatheProfile(dishProfile, smallSeg), matMetal));
        dosingDish.position.set(dishX, dishY, dishZ);
        animGroup.add(dosingDish);

        const dishFloorY = dishY + L.dishH * 0.34;
        const dishCapsules = [
            [dishX - 0.018 * S, dishFloorY + L.rSoftgel - 0.002 * S, dishZ + 0.012 * S, 0.42, matSoftgel],
            [dishX + 0.020 * S, dishFloorY + L.rSoftgel - 0.002 * S, dishZ - 0.016 * S, -0.78, matSoftgelAlt]
        ];
        dishCapsules.forEach(([cx, cy, cz, yaw, mat], idx) => {
            const capMesh = makeMesh(`dish_capsule_${idx}`, softgelGeo, mat);
            capMesh.position.set(cx, cy, cz);
            capMesh.rotation.set(Math.PI * 0.5, yaw, 0);
            animGroup.add(capMesh);
        });

        const floorCapsY = (hasPedestal ? surfaceTopY : 0) + L.rSoftgel - 0.003 * S;
        const spilledCapsules = [
            [-0.245 * S, floorCapsY, 0.165 * S, 0.62, matSoftgel],
            [-0.185 * S, floorCapsY, 0.232 * S, -0.45, matSoftgelAlt]
        ];
        spilledCapsules.forEach(([cx, cy, cz, yaw, mat], idx) => {
            const capMesh = makeMesh(`spilled_capsule_${idx}`, softgelGeo, mat);
            capMesh.position.set(cx, cy, cz);
            capMesh.rotation.set(Math.PI * 0.5, yaw, 0);
            animGroup.add(capMesh);
        });
    }

    softgelGeo.dispose();

    const bottleTopY = capBaseY + L.capH;
    addSocket('label_anchor', animGroup, [0, bottleTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vitamin_bottle_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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